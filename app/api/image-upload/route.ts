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

// The browser has already uploaded the image to Cloudinary.
// Verify it belongs to this user, enforce the plan limits, then save a record.
export async function POST(req: NextRequest) {
    try {
        const { userId } = await auth();
        if (!userId) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { publicId, title } = await req.json();
        if (typeof publicId !== "string" || !publicId.startsWith(`image-uploads/${userId}/`)) {
            return NextResponse.json({ error: "Invalid upload" }, { status: 400 });
        }

        // Rejected assets are left for the existing orphan cleanup job.
        // Never destroy a client-supplied public ID during registration.
        const reject = (message: string, status: number) =>
            NextResponse.json({ error: message }, { status });

        const prisma = getPrisma();
        const existing = await prisma.image.findFirst({ where: { publicId, userId } });
        if (existing) return NextResponse.json(existing);

        const asset = await cloudinary.api.resource(publicId, { resource_type: "image" });

        if (asset.bytes > LIMITS.maxImageBytes) {
            return reject("Image is larger than the 10 MB limit", 413);
        }
        if (asset.width * asset.height > LIMITS.maxImagePixels) {
            return reject("Image is larger than 25 megapixels", 413);
        }

        const safeTitle = (typeof title === "string" && title.trim() ? title.trim() : "Untitled").slice(0, 100);

        return await withUploadLock(prisma, userId, async (tx, now) => {
            const existing = await tx.image.findFirst({ where: { publicId, userId } });
            if (existing) return NextResponse.json(existing);

            const usage = await getUsage(tx, userId, now);
            const reason = blockReason(usage, asset.bytes);
            if (reason) return reject(reason, 403);

            const image = await tx.image.create({
                    data: {
                        userId,
                        title: safeTitle,
                        publicId,
                        originalSize: Math.round(asset.bytes),
                        width: Math.round(asset.width),
                        height: Math.round(asset.height),
                    },
                });
            await recordExport(tx, userId, now);
            return NextResponse.json(image);
        });
    } catch (error) {
        console.log("Save image failed", error);
        return NextResponse.json({ error: "Could not save image" }, { status: 500 });
    }
}
