import Link from "next/link"
import {
  Award,
  GraduationCap,
  Target,
  CalendarClock,
  ArrowRight,
  MessageSquareText,
  FolderKanban,
  FileCheck2,
  ClipboardList,
  CircleAlert,
} from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { StatCard, DmaicStepper } from "@/components/widgets"
import { StatusBadge, BeltBadge } from "@/components/status"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  currentParticipant as p,
  dmaicProgress,
  pendingTasks,
  upcomingTollgate,
} from "@/lib/data"

const quickAccess = [
  { href: "/participant/project", label: "Continue Project", desc: "Analyze phase", icon: FolderKanban },
  { href: "/participant/coach", label: "Ask AI Coach", desc: "Get guidance", icon: MessageSquareText },
  { href: "/participant/exam", label: "Practice Exam", desc: "71% ready", icon: GraduationCap },
  { href: "/participant/tollgate", label: "Submit Evidence", desc: "3 items missing", icon: FileCheck2 },
]

export default function ParticipantDashboard() {
  return (
    <AppShell
      role="participant"
      title={`Welcome back, ${p.name.split(" ")[0]}`}
      subtitle={`${p.belt} · ${p.department} · ${p.site}`}
    >
      {/* Hero project banner */}
      <Card className="mb-6 overflow-hidden border-border bg-primary text-primary-foreground">
        <CardContent className="flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <Badge className="border-0 bg-primary-foreground/15 text-primary-foreground">{p.project.id}</Badge>
              <span className="text-sm text-primary-foreground/70">Current project</span>
            </div>
            <h2 className="text-xl font-semibold">{p.project.title}</h2>
            <p className="text-sm text-primary-foreground/80">
              Baseline {p.project.baseline} → Target {p.project.target} · Expected impact {p.project.expectedImpact}
            </p>
          </div>
          <Button
            variant="secondary"
            render={<Link href="/participant/project" />}
            className="shrink-0 bg-primary-foreground text-primary hover:bg-primary-foreground/90"
          >
            Open workspace
            <ArrowRight data-icon="inline-end" />
          </Button>
        </CardContent>
      </Card>

      {/* Stat cards */}
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Belt level" value="Green Belt" sub="Black Belt eligible after cert" icon={Award} accent="green" />
        <StatCard label="Certification readiness" value={`${p.certReadiness}%`} sub="On track for Q3 review" icon={Target} accent="primary" />
        <StatCard label="Exam readiness" value={`${p.examReadiness}%`} sub="2 weak topics" icon={GraduationCap} accent="amber" />
        <StatCard label="Pending tasks" value={String(pendingTasks.length)} sub="2 due this week" icon={ClipboardList} accent="blue" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left column */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          <Card className="border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>DMAIC Roadmap Progress</CardTitle>
                  <CardDescription>Your project is in the Analyze phase</CardDescription>
                </div>
                <StatusBadge status="In Progress" />
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-6">
              <DmaicStepper data={dmaicProgress} current={p.project.currentPhase} />
              <Separator />
              <div className="grid gap-4 sm:grid-cols-2">
                {dmaicProgress.map((d) => (
                  <div key={d.phase} className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-foreground">{d.phase}</span>
                      <span className="text-muted-foreground">{d.progress}%</span>
                    </div>
                    <Progress value={d.progress} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader>
              <CardTitle>Quick access</CardTitle>
              <CardDescription>Jump back into your work</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {quickAccess.map((q) => (
                <Link key={q.href} href={q.href} className="group">
                  <div className="flex h-full flex-col gap-3 rounded-lg border border-border p-4 transition-colors hover:border-primary/40 hover:bg-accent/40">
                    <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <q.icon className="size-5" />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-foreground">{q.label}</p>
                      <p className="text-xs text-muted-foreground">{q.desc}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-6">
          <Card className="border-chart-4/30 bg-chart-4/5">
            <CardHeader>
              <div className="flex items-center gap-2">
                <CalendarClock className="size-4 text-chart-4" />
                <CardTitle className="text-base">Upcoming tollgate review</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Phase</span>
                <Badge variant="outline" className="border-chart-4/40 bg-chart-4/15 text-chart-4">
                  {upcomingTollgate.phase}
                </Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">When</span>
                <span className="font-medium text-foreground">
                  {upcomingTollgate.date}, {upcomingTollgate.time}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Reviewer</span>
                <span className="font-medium text-foreground">Bilal Ahmed</span>
              </div>
              <Separator />
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Readiness</span>
                  <span className="font-medium text-foreground">{upcomingTollgate.readiness}%</span>
                </div>
                <Progress value={upcomingTollgate.readiness} />
              </div>
              <Button variant="outline" size="sm" render={<Link href="/participant/tollgate" />}>
                View readiness checklist
              </Button>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-base">Pending tasks</CardTitle>
              <CardDescription>Complete these to stay on track</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {pendingTasks.map((task) => (
                <div key={task.id} className="flex items-start gap-3 rounded-lg border border-border p-3">
                  <span
                    className={
                      task.priority === "high"
                        ? "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive"
                        : "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-chart-4/15 text-chart-4"
                    }
                  >
                    <CircleAlert className="size-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-foreground">{task.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {task.phase} phase · Due {task.due}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  )
}
