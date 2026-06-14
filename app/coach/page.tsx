import Link from "next/link"
import { Users, Inbox, AlertTriangle, Award, ArrowRight, Sparkles, ClipboardList } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { StatCard } from "@/components/widgets"
import { PhaseChart } from "./phase-chart"
import { ProjectTable } from "@/components/project-table"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { coach, aiFlaggedIssues, projects } from "@/lib/data"

export default function CoachDashboard() {
  const certReady = projects.filter((p) => p.status === "Ready for Review")
  return (
    <AppShell
      role="coach"
      title="Coach Dashboard"
      subtitle={`${coach.name} · ${coach.title}`}
      action={
        <Button render={<Link href="/coach/review" />}>
          <ClipboardList data-icon="inline-start" />
          Review submissions
        </Button>
      }
    >
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Participants assigned" value={String(coach.participants)} sub="Across 5 departments" icon={Users} accent="primary" />
        <StatCard label="Submissions waiting" value={String(coach.submissionsWaiting)} sub="Oldest 2 days ago" icon={Inbox} accent="amber" />
        <StatCard label="Projects at risk" value={String(coach.atRisk)} sub="Need intervention" icon={AlertTriangle} accent="primary" />
        <StatCard label="Cert candidates ready" value={String(coach.certReady)} sub="Pending evaluation" icon={Award} accent="green" />
      </div>

      <div className="mb-6 grid gap-6 lg:grid-cols-3">
        <Card className="border-border lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Projects by DMAIC phase</CardTitle>
            <CardDescription>Distribution of your 14 active projects</CardDescription>
          </CardHeader>
          <CardContent>
            <PhaseChart />
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-primary" />
              <CardTitle className="text-sm">Recent AI-flagged issues</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {aiFlaggedIssues.map((issue) => (
              <div key={issue.id} className="flex items-start gap-3 rounded-lg border border-border p-3">
                <span
                  className={cn(
                    "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full",
                    issue.severity === "high" ? "bg-destructive/10 text-destructive" : "bg-chart-4/15 text-chart-4",
                  )}
                >
                  <AlertTriangle className="size-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground">{issue.issue}</p>
                  <p className="truncate text-xs text-muted-foreground">{issue.project}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="mb-6 border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base">Certification candidates ready for evaluation</CardTitle>
              <CardDescription>Phases submitted and awaiting your decision</CardDescription>
            </div>
            <Badge variant="outline" className="border-chart-2/30 bg-chart-2/10 text-chart-2">
              {certReady.length} ready
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {certReady.map((p) => (
            <div key={p.id} className="flex flex-wrap items-center gap-3 rounded-lg border border-border p-4">
              <div className="min-w-0 flex-1">
                <p className="font-medium text-foreground">{p.name}</p>
                <p className="text-xs text-muted-foreground">
                  {p.lead} · {p.department} · {p.phase} phase
                </p>
              </div>
              <Badge variant="secondary" className="font-normal">
                {p.belt}
              </Badge>
              <Button size="sm" variant="outline" render={<Link href="/coach/review" />}>
                Review
                <ArrowRight data-icon="inline-end" />
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="border-border">
        <CardHeader>
          <CardTitle className="text-base">Project teams</CardTitle>
          <CardDescription>Status, phase, last activity and next action</CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <ProjectTable showRisk />
        </CardContent>
      </Card>
    </AppShell>
  )
}
