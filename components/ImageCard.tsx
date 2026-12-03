import React, { useState } from "react"
import Link from "next/link"
import { getCldImageUrl } from "next-cloudinary"
import { Trash2, Sparkles } from "lucide-react"
import dayjs from "dayjs"
import relativeTime from "dayjs/plugin/relativeTime"
import { filesize } from "filesize"
import { Image as ImageRecord } from "@prisma/client"

dayjs.extend(relativeTime)

interface ImageCardProps {
    image: ImageRecord
    onDelete: (id: string) => Promise<void>
}

const ImageCard: React.FC<ImageCardProps> = ({ image, onDelete }) => {
    const [confirming, setConfirming] = useState(false)
    const [busy, setBusy] = useState(false)

    const thumb = getCldImageUrl({
        src: image.publicId,
        width: 400,
        height: 225,
        crop: "fill",
        gravity: "auto",
        format: "jpg",
        quality: "auto",
    })

    const confirmDelete = async () => {
        setBusy(true)
        try {
            await onDelete(image.id)
        } catch {
            // the parent shows the error message
        } finally {
            setBusy(false)
            setConfirming(false)
        }
    }

    return (
        <div className="overflow-hidden rounded-2xl border border-line bg-surface">
            <figure className="aspect-video bg-canvas">
                <img src={thumb} alt={image.title} className="h-full w-full object-cover" />
            </figure>
            <div className="p-4">
                <h2 className="break-words text-base font-semibold tracking-tight">{image.title}</h2>
                <p className="mt-0.5 text-xs text-muted">
                    Uploaded {dayjs(image.createdAt).fromNow()}
                </p>

                <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line text-sm">
                    <div className="bg-surface px-3 py-2">
                        <dt className="text-xs text-muted">File size</dt>
                        <dd className="font-medium tabular-nums">{filesize(Number(image.originalSize))}</dd>
                    </div>
                    <div className="bg-surface px-3 py-2">
                        <dt className="text-xs text-muted">Dimensions</dt>
                        <dd className="font-medium tabular-nums">{image.width}×{image.height}</dd>
                    </div>
                </dl>

                {confirming ? (
                    <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3">
                        <p className="text-sm font-medium">Delete this image? This can&apos;t be undone.</p>
                        <div className="mt-2 flex justify-end gap-2">
                            <button className="inline-flex h-8 items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-brand disabled:opacity-50 disabled:pointer-events-none hover:bg-warm-hover" disabled={busy} onClick={() => setConfirming(false)}>
                                Cancel
                            </button>
                            <button className="inline-flex h-8 items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-brand disabled:opacity-50 disabled:pointer-events-none bg-red-600 text-white hover:bg-red-700" disabled={busy} onClick={confirmDelete}>
                                {busy ? "Deleting…" : "Delete"}
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="mt-4 flex items-center justify-between">
                        <button
                            className="inline-flex h-8 items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-brand disabled:opacity-50 disabled:pointer-events-none hover:bg-warm-hover text-red-600"
                            onClick={() => setConfirming(true)}
                            aria-label="Delete image"
                        >
                            <Trash2 size={16} />
                        </button>
                        <Link href={`/social-share?img=${image.id}`} className="inline-flex h-8 items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-brand disabled:opacity-50 disabled:pointer-events-none bg-ink text-white hover:bg-ink-hover gap-2">
                            <Sparkles size={16} /> Open in Studio
                        </Link>
                    </div>
                )}
            </div>
        </div>
    )
}

export default ImageCard
