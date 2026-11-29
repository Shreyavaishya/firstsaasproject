"use client"
import React, { useState, useEffect, useCallback } from 'react'
import axios from 'axios'
import Link from 'next/link'
import { Upload, Image as ImageIcon, ArrowUpRight, Video as VideoIcon, Sparkles } from "lucide-react"
import VideoCard from '@/components/VideoCard'
import ImageCard from '@/components/ImageCard'
import UsageMeter from '@/components/UsageMeter'
import { Video } from '@/types/index'
import { Image as ImageRecord } from '@prisma/client'

type Tab = "videos" | "images"

function Home() {
    const [videos, setVideos] = useState<Video[]>([])
    const [images, setImages] = useState<ImageRecord[]>([])
    const [tab, setTab] = useState<Tab>("videos")
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [usageKey, setUsageKey] = useState(0)

    const fetchLibrary = useCallback(async () => {
        try {
            const [videoRes, imageRes] = await Promise.all([
                axios.get("/api/videos"),
                axios.get("/api/images"),
            ])
            if (!Array.isArray(videoRes.data) || !Array.isArray(imageRes.data)) {
                throw new Error("Unexpected response format")
            }
            setVideos(videoRes.data)
            setImages(imageRes.data)
        } catch (err) {
            console.error(err)
            setError("Failed to load your library")
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        fetchLibrary()
    }, [fetchLibrary])

    const handleDownload = useCallback((url: string, title: string) => {
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", `${title}.mp4`);
        link.setAttribute("target", "_blank");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }, [])

    const handleDeleteVideo = useCallback(async (id: string) => {
        setError(null)
        try {
            await axios.delete(`/api/videos/${id}`)
            setVideos((prev) => prev.filter((v) => v.id !== id))
            setUsageKey((k) => k + 1)
        } catch (err) {
            console.error(err)
            setError("Could not delete the video. Please try again.")
            throw err
        }
    }, [])

    const handleRenameVideo = useCallback(async (id: string, title: string, description: string) => {
        setError(null)
        try {
            const res = await axios.patch(`/api/videos/${id}`, { title, description })
            setVideos((prev) => prev.map((v) => (v.id === id ? res.data : v)))
        } catch (err) {
            console.error(err)
            setError("Could not save your changes. Please try again.")
            throw err
        }
    }, [])

    const handleDeleteImage = useCallback(async (id: string) => {
        setError(null)
        try {
            await axios.delete(`/api/images/${id}`)
            setImages((prev) => prev.filter((i) => i.id !== id))
            setUsageKey((k) => k + 1)
        } catch (err) {
            console.error(err)
            setError("Could not delete the image. Please try again.")
            throw err
        }
    }, [])

    if (loading) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center gap-3">
                <span className="h-8 w-8 rounded-full border-2 border-brand-border border-t-brand motion-safe:animate-spin text-brand"></span>
                <p className="text-sm font-medium text-muted">Loading your Pixora workspace...</p>
            </div>
        )
    }

    return (
        <div className="mx-auto min-h-screen max-w-6xl px-6 py-8">

            <header className="mb-7">
                <p className="mb-2 text-xs font-medium text-brand">YOUR WORKSPACE</p>
                <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Create without limits.</h1>
                <p className="mt-2 text-sm text-muted">Resize, compress and manage your media in one place.</p>
            </header>
            <div className="mb-6 rounded-2xl border border-[#e8e2da] bg-white p-6">
                <Sparkles className="mb-3 h-6 w-6 text-brand" />
                <h2 className="text-xl font-semibold tracking-tight">One upload. Every platform.</h2>
                <p className="mt-1 text-sm text-muted">Choose a tool to start your next creation.</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {([{href:"/social-share", title:"Resize an image", description:"Social-ready dimensions", Icon:ImageIcon},{href:"/video-upload", title:"Compress a video", description:"Smaller files, easy sharing", Icon:VideoIcon}]).map(({href,title,description,Icon}) => (
                        <Link key={href} href={href} className="flex items-center gap-3 rounded-xl border border-[#e8e2da] bg-[#fcfaf7] p-4 motion-safe:transition-colors hover:border-brand focus-visible:outline-2 focus-visible:outline-brand">
                            <Icon className="h-5 w-5 shrink-0 text-brand"/><span className="flex-1"><span className="block text-sm font-semibold">{title}</span><span className="block text-xs text-muted">{description}</span></span><ArrowUpRight className="h-4 w-4 text-muted"/>
                        </Link>
                    ))}
                </div>
            </div>
            <UsageMeter refreshKey={usageKey} />
            <h2 className="mb-3 text-lg font-semibold tracking-tight">Your library</h2>

            {/* Tabs + action */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
                <div role="tablist" className="flex gap-1 rounded-xl border border-line bg-[#f1efeb] p-1">
                    <button
                        role="tab"
                        aria-selected={tab === "videos"} className={`rounded-lg px-3 py-2 text-sm ${tab === "videos" ? "bg-white shadow-sm font-medium" : "text-muted"}`}
                        onClick={() => setTab("videos")}
                    >
                        Videos ({videos.length})
                    </button>
                    <button
                        role="tab"
                        aria-selected={tab === "images"} className={`rounded-lg px-3 py-2 text-sm ${tab === "images" ? "bg-white shadow-sm font-medium" : "text-muted"}`}
                        onClick={() => setTab("images")}
                    >
                        Images ({images.length})
                    </button>
                </div>

                <Link
                    href={tab === "videos" ? "/video-upload" : "/social-share"}
                    className="rounded-lg bg-ink px-4 py-2.5 text-sm font-medium text-white hover:bg-ink-hover"
                >
                    {tab === "videos" ? "Upload Video" : "New Image"}
                </Link>
            </div>

            {error && (
                <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                    <span>{error}</span>
                </div>
            )}

            {/* Library grids */}
            {tab === "videos" ? (
                videos.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-white p-10 text-center">
                        <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                            <Upload className="h-5 w-5" />
                        </span>
                        <p className="text-base font-medium">No videos yet</p>
                        <p className="mt-1 text-sm text-muted">Click Upload Video to add your first one.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {videos.map((video) => (
                            <VideoCard
                                key={video.id}
                                video={video}
                                onDownload={handleDownload}
                                onDelete={handleDeleteVideo}
                                onRename={handleRenameVideo}
                            />
                        ))}
                    </div>
                )
            ) : images.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-white p-10 text-center">
                    <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                        <ImageIcon className="h-5 w-5" />
                    </span>
                    <p className="text-base font-medium">No images yet</p>
                    <p className="mt-1 text-sm text-muted">Upload one in Social Studio and it will be saved here.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {images.map((image) => (
                        <ImageCard key={image.id} image={image} onDelete={handleDeleteImage} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Home;
