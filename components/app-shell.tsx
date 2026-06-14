"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  MessageSquareText,
  FolderKanban,
  FileText,
  ClipboardCheck,
  GraduationCap,
  Users,
  ClipboardList,
  Table2,
  BarChart3,
  Menu,
  Bell,
  Search,
  ChevronLeft,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Logo } from "@/components/logo"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

type Role = "participant" | "coach" | "manager"

type NavItem = { href: string; label: string; icon: React.ComponentType<{ className?: string }> }

const NAV: Record<Role, { title: string; items: NavItem[] }> = {
  participant: {
    title: "Participant Workspace",
    items: [
      { href: "/participant", label: "Dashboard", icon: LayoutDashboard },
      { href: "/participant/coach", label: "Ask AI Coach", icon: MessageSquareText },
      { href: "/participant/project", label: "DMAIC Workspace", icon: FolderKanban },
      { href: "/participant/charter", label: "Project Charter", icon: FileText },
      { href: "/participant/tollgate", label: "Tollgate Readiness", icon: ClipboardCheck },
      { href: "/participant/exam", label: "Exam Preparation", icon: GraduationCap },
    ],
  },
  coach: {
    title: "Coach Console",
    items: [
      { href: "/coach", label: "Coach Dashboard", icon: LayoutDashboard },
      { href: "/coach/review", label: "Project Review", icon: ClipboardList },
      { href: "/coach/portfolio", label: "Project Portfolio", icon: Table2 },
    ],
  },
  manager: {
    title: "Management",
    items: [
      { href: "/manager", label: "Management Dashboard", icon: BarChart3 },
      { href: "/manager/portfolio", label: "Project Portfolio", icon: Table2 },
    ],
  },
}

const ROLE_USER: Record<Role, { name: string; sub: string; initials: string }> = {
  participant: { name: "Ayesha Khan", sub: "Green Belt · QA", initials: "AK" },
  coach: { name: "Bilal Ahmed", sub: "Master Black Belt", initials: "BA" },
  manager: { name: "Imran Sheikh", sub: "Plant Director", initials: "IS" },
}

function SidebarNav({ role, onNavigate }: { role: Role; onNavigate?: () => void }) {
  const pathname = usePathname()
  const { title, items } = NAV[role]
  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex h-16 items-center border-b border-sidebar-border px-5">
        <Link href="/">
          <Logo />
        </Link>
      </div>
      <div className="px-3 py-4">
        <p className="px-3 pb-2 text-[11px] font-medium uppercase tracking-wider text-sidebar-foreground/50">
          {title}
        </p>
        <nav className="flex flex-col gap-1">
          {items.map((item) => {
            const active = pathname === item.href
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                  active
                    ? "bg-sidebar-primary font-medium text-sidebar-primary-foreground"
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                )}
              >
                <Icon className="size-4 shrink-0" />
                {item.label}
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="mt-auto p-3">
        <div className="rounded-lg bg-sidebar-accent p-3">
          <p className="text-xs font-medium text-sidebar-accent-foreground">Fatima Group</p>
          <p className="text-[11px] text-sidebar-foreground/60">Fertilizer Manufacturing · Sadiqabad</p>
        </div>
        <Link
          href="/"
          onClick={onNavigate}
          className="mt-2 flex items-center gap-2 rounded-md px-3 py-2 text-xs text-sidebar-foreground/60 hover:text-sidebar-foreground"
        >
          <ChevronLeft className="size-3.5" />
          Switch role / sign out
        </Link>
      </div>
    </div>
  )
}

export function AppShell({
  role,
  title,
  subtitle,
  children,
  action,
}: {
  role: Role
  title: string
  subtitle?: string
  children: React.ReactNode
  action?: React.ReactNode
}) {
  const [open, setOpen] = useState(false)
  const user = ROLE_USER[role]

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="fixed inset-y-0 w-64">
          <SidebarNav role={role} />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-card/95 px-4 backdrop-blur md:px-6">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
                  <Menu className="size-5" />
                </Button>
              }
            />
            <SheetContent side="left" className="w-64 p-0">
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <SidebarNav role={role} onNavigate={() => setOpen(false)} />
            </SheetContent>
          </Sheet>

          <div className="hidden min-w-0 flex-1 md:block">
            <h1 className="truncate text-base font-semibold text-foreground">{title}</h1>
            {subtitle && <p className="truncate text-xs text-muted-foreground">{subtitle}</p>}
          </div>

          <div className="relative ml-auto hidden w-64 lg:block">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search projects, tools…" className="bg-secondary pl-9" />
          </div>

          <Button variant="ghost" size="icon" aria-label="Notifications" className="relative">
            <Bell className="size-5" />
            <span className="absolute right-2 top-2 size-2 rounded-full bg-destructive" />
          </Button>

          <div className="flex items-center gap-2.5 pl-1">
            <Avatar className="size-9">
              <AvatarFallback className="bg-primary text-xs font-semibold text-primary-foreground">
                {user.initials}
              </AvatarFallback>
            </Avatar>
            <div className="hidden leading-tight sm:block">
              <p className="text-sm font-medium text-foreground">{user.name}</p>
              <p className="text-xs text-muted-foreground">{user.sub}</p>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 md:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-7xl">
            <div className="mb-6 flex flex-wrap items-start justify-between gap-3 md:hidden">
              <div>
                <h1 className="text-lg font-semibold text-foreground">{title}</h1>
                {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
              </div>
            </div>
            {action && (
              <div className="mb-6 hidden items-center justify-end md:flex">
                <Badge variant="outline" className="mr-auto gap-1.5 font-normal">
                  <span className="size-1.5 rounded-full bg-chart-2" />
                  Demo data · Fatima Group
                </Badge>
                {action}
              </div>
            )}
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
