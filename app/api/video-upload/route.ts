import { NextRequest, NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";
import { auth } from "@clerk/nextjs/server";
import { getPrisma } from "@/lib/db";
import { LIMITS } from "@/lib/limits";
import { getUsage, blockReason, recordExport, withUploadLock } from "@/lib/usage";

cloudinary.config({
    cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

// The browser has already uploaded the file to Cloudinary.
// Here we verify it, enforce the plan limits and save a record.
// Sizes come from Cloudinary, not the client.
export async function POST(request: NextRequest) {
    try {
        const { userId } = await auth();
        if (!userId) {
            return NextResponse.json({ error: "Unauthorized. Please sign in first." }, { status: 401 });
        }

        const { publicId, title, description, duration: clientDuration } = await request.json();

        if (typeof publicId !== "string" || !publicId.startsWith(`video-uploads/${userId}/`)) {
            return NextResponse.json({ error: "Invalid upload" }, { status: 400 });
        }
        if (typeof title !== "string" || !title.trim()) {
            return NextResponse.json({ error: "Title is required" }, { status: 400 });
        }

        // Rejected assets are left for the existing orphan cleanup job.
        // Never destroy a client-supplied public ID during registration.
        const reject = (message: string, status: number) =>
            NextResponse.json({ error: message }, { status });

        const prisma = getPrisma();
        const existing = await prisma.video.findFirst({ where: { publicId, userId } });
        if (existing) return NextResponse.json(existing);

        const asset = await cloudinary.api.resource(publicId, { resource_type: "video" });

        if (asset.bytes > LIMITS.maxVideoBytes) {
            return reject("Video is larger than the 40 MB limit", 413);
        }

        // Cloudinary's lookup may omit duration; fall back to what the upload response said
        const fallbackDuration =
            typeof clientDuration === "number" && isFinite(clientDuration) && clientDuration > 0 && clientDuration < 86400
                ? clientDuration
                : 0;

        const compressedBytes = asset.derived?.[0]?.bytes ?? asset.bytes;

        return await withUploadLock(prisma, userId, async (tx, now) => {
            const existing = await tx.video.findFirst({ where: { publicId, userId } });
            if (existing) return NextResponse.json(existing);

            const usage = await getUsage(tx, userId, now);
            const reason = blockReason(usage, asset.bytes + compressedBytes);
            if (reason) return reject(reason, 403);

            const video = await tx.video.create({
                    data: {
                        userId,
                        title: title.trim().slice(0, 100),
                        description: typeof description === "string" && description.trim() ? description.trim().slice(0, 500) : null,
                        publicId,
                        originalSize: Math.round(asset.bytes),
                        compressedSize: Math.round(compressedBytes),
                        duration: asset.duration || fallbackDuration,
                    },
                });
            await recordExport(tx, userId, now);
            return NextResponse.json(video);
        });
    } catch (error) {
        console.log("Save video failed", error);
        return NextResponse.json({ error: "Could not save video" }, { status: 500 });
    }
}
