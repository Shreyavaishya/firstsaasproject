import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { v2 as cloudinary } from "cloudinary";
import { auth } from "@clerk/nextjs/server";
import { getPrisma } from "@/lib/db";
import { getUsage, blockReason } from "@/lib/usage";
import { allowUploadSignature } from "@/lib/rateLimit";

export async function POST(req: NextRequest) {
    try {
        const { userId } = await auth();
        if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        const body = await req.json().catch(() => null);
        if (body?.kind !== "image" && body?.kind !== "video") {
            return NextResponse.json({ error: "Invalid upload type" }, { status: 400 });
        }
        const kind: "image" | "video" = body.kind;
        const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
        const apiKey = process.env.CLOUDINARY_API_KEY;
        const apiSecret = process.env.CLOUDINARY_API_SECRET;
        if (!cloudName || !apiKey || !apiSecret) return NextResponse.json({ error: "Upload service unavailable" }, { status: 500 });
        const rate = await allowUploadSignature(userId);
        if (!rate.allowed) return NextResponse.json({ error: "Too many upload requests. Please try again later." }, { status: 429, headers: { "Retry-After": String(rate.retryAfter) } });
        const reason = blockReason(await getUsage(getPrisma(), userId));
        if (reason) return NextResponse.json({ error: reason }, { status: 403 });
        const timestamp = Math.round(Date.now() / 1000);
        const folder = `${kind}-uploads/${userId}`;
        const publicId = randomUUID();
        const overwrite = "false";
        const eager = kind === "video" ? "q_auto,f_mp4" : undefined;
        const params: Record<string, string | number> = { timestamp, folder, public_id: publicId, overwrite };
        if (eager) params.eager = eager;
        const signature = cloudinary.utils.api_sign_request(params, apiSecret);
        return NextResponse.json({ signature, timestamp, folder, publicId, overwrite, eager, apiKey, cloudName, resourceType: kind });
    } catch (error) {
        console.error("Upload signature failed", error);
        return NextResponse.json({ error: "Could not authorize upload" }, { status: 500 });
    }
}
