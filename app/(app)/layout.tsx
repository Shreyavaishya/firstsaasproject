"use client"
import type { ReactNode } from "react"
import { palletface } from "palletface"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useClerk, useUser } from "@clerk/nextjs"
import { LayoutGrid, Image, Video, Layers, ChevronUp } from "lucide-react"

const links = [{href:"/home",label:"Overview",Icon:LayoutGrid},{href:"/social-share",label:"Social Studio",Icon:Image},{href:"/video-upload",label:"Video tools",Icon:Video}]
export default function AppLayout({children}:{children:ReactNode}) {
 const pathname = usePathname()
 const {openUserProfile} = useClerk()
 const {user,isLoaded} = useUser()
 const avatarSrc = user ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(palletface(user.id, { style: "geometric-tile", px: 80, name: user.firstName || "P" }))}` : undefined
 return <div data-theme="light" data-pixora-appearance="light" className="min-h-screen bg-canvas text-ink md:flex" style={{colorScheme:"light"}}>
  <aside className="flex shrink-0 flex-col gap-5 border-b border-line bg-warm-surface p-4 md:sticky md:top-0 md:h-dvh md:w-60 md:border-b-0 md:border-r">
   <Link href="/home" className="flex items-center gap-2.5 px-2 py-2 text-xl font-semibold tracking-tight"><span className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-white"><Layers size={18}/></span>Pixora</Link>
   <nav aria-label="Workspace" className="flex gap-1 overflow-x-auto md:flex-col">
    <p className="hidden px-3 pb-2 text-[11px] font-semibold tracking-wider text-muted md:block">WORKSPACE</p>
    {links.map(({href,label,Icon})=>{const active=pathname===href||pathname.startsWith(href+"/");return <Link key={href} href={href} aria-current={active?"page":undefined} className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-brand motion-safe:transition-colors ${active?"bg-brand-soft text-brand-strong":"text-ink-2 hover:bg-warm-hover"}`}><Icon size={17}/>{label}</Link>})}
   </nav>
   <button type="button" disabled={!isLoaded||!user} onClick={()=>openUserProfile()} className="flex items-center gap-3 rounded-xl border border-line bg-surface p-3 text-left hover:bg-warm-hover focus-visible:outline-2 focus-visible:outline-brand disabled:opacity-50 md:mt-auto" aria-label="Open account settings"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand-soft font-semibold text-brand-strong">{avatarSrc ? <img src={avatarSrc} alt="" width={44} height={44} className="h-11 w-11 rounded-lg object-cover" /> : "P"}</span><span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{user?.firstName||"My workspace"}</span><span className="block text-xs text-muted">My workspace</span></span><ChevronUp size={16}/></button>
  </aside>
  <div className="min-w-0 flex-1"><header className="border-b border-line bg-warm-surface px-6 py-4 text-sm text-muted">Workspace / <span className="font-medium text-ink">{links.find(l=>pathname===l.href)?.label||"Overview"}</span></header><main>{children}</main></div>
 </div>
}
