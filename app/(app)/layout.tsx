"use client"

import type { ReactNode } from "react"
import { palletface } from "palletface"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useClerk, useUser } from "@clerk/nextjs"
import { LayoutGrid, Image, Video, Layers, ChevronUp } from "lucide-react"

const links = [
  { href: "/home", label: "Overview", Icon: LayoutGrid },
  { href: "/social-share", label: "Social Studio", Icon: Image },
  { href: "/video-upload", label: "Video tools", Icon: Video },
]

export default function AppLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const { openUserProfile } = useClerk()
  const { user, isLoaded } = useUser()
  const avatarSrc = user ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(palletface(user.id, { style: "geometric-tile", px: 80, name: user.firstName || "P" }))}` : undefined
  const accountDisabled = !isLoaded || !user
  const activeLink = links.find(({ href }) => pathname === href || pathname.startsWith(href + "/"))

  return (
    <div data-pixora-appearance="light" className="min-h-screen bg-canvas text-ink md:flex" style={{ colorScheme: "light" }}>
      <aside className="flex min-w-0 shrink-0 flex-col gap-3 border-b border-line bg-warm-surface p-3 md:sticky md:top-0 md:h-dvh md:w-60 md:gap-5 md:border-b-0 md:border-r md:p-4">
        <div className="flex items-center justify-between gap-3">
          <Link href="/home" className="flex items-center gap-2.5 px-2 py-2 text-xl font-semibold tracking-tight">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-white"><Layers size={18} aria-hidden="true" /></span>
            Pixora
          </Link>
          <button type="button" disabled={accountDisabled} onClick={() => openUserProfile()} aria-label="Open account settings" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line bg-surface focus-visible:outline-2 focus-visible:outline-brand disabled:opacity-50 md:hidden">
            {avatarSrc ? <img src={avatarSrc} alt="" width={36} height={36} className="h-9 w-9 rounded-full object-cover" /> : <span className="font-semibold text-brand-strong">P</span>}
          </button>
        </div>
        <nav aria-label="Workspace" className="grid grid-cols-3 gap-1 md:flex md:flex-col">
          <p className="hidden px-3 pb-2 text-[11px] font-semibold tracking-wider text-muted md:block">WORKSPACE</p>
          {links.map(({ href, label, Icon }) => {
            const active = activeLink?.href === href
            return (
              <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-lg px-1 py-2 text-center text-xs font-medium leading-tight focus-visible:outline-2 focus-visible:outline-brand motion-safe:transition-colors md:flex-row md:justify-start md:gap-3 md:px-3 md:py-2.5 md:text-left md:text-sm ${active ? "bg-brand-soft text-brand-strong" : "text-ink-2 hover:bg-warm-hover"}`}>
                <Icon size={17} className="shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </Link>
            )
          })}
        </nav>
        <button type="button" disabled={accountDisabled} onClick={() => openUserProfile()} className="hidden items-center gap-3 rounded-xl border border-line bg-surface p-3 text-left hover:bg-warm-hover focus-visible:outline-2 focus-visible:outline-brand disabled:opacity-50 md:mt-auto md:flex" aria-label="Open account settings">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand-soft font-semibold text-brand-strong">
            {avatarSrc ? <img src={avatarSrc} alt="" width={44} height={44} className="h-11 w-11 rounded-lg object-cover" /> : "P"}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-medium">{user?.firstName || "My workspace"}</span>
            <span className="block text-xs text-muted">My workspace</span>
          </span>
          <ChevronUp size={16} aria-hidden="true" />
        </button>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="border-b border-line bg-warm-surface px-4 py-3 text-xs text-muted md:px-6 md:py-4 md:text-sm">
          Workspace / <span className="font-medium text-ink">{activeLink?.label || "Overview"}</span>
        </header>
        <main>{children}</main>
      </div>
    </div>
  )
}
