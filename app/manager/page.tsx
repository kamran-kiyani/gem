import { Users, FolderKanban, CheckCircle2, Award, TrendingUp, AlertTriangle } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { StatCard } from "@/components/widgets"
import { BeltBadge } from "@/components/status"
import { ImpactTrendChart, DeptImpactChart, PhasePortfolioChart } from "./charts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { managementStats, certPipeline, projects, projectsByDept } from "@/lib/data"

export default function ManagerDashboard() {
  const atRisk = projects.filter((p) => p.risk === "at-risk")
  return (
    <AppShell
      role="manager"
      title="Management Dashboard"
      subtitle="Lean Six Sigma program overview · Fatima Group"
      action={
        <Button variant="outline" size="sm">
          Export board report
        </Button>
      }
    >
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
          <StatCard label="Total participants" value={String(managementStats.totalParticipants)} sub="Enrolled across belts" icon={Users} accent="primary" />
          <StatCard label="Active projects" value={String(managementStats.activeProjects)} sub="In execution" icon={FolderKanban} accent="blue" />
          <StatCard label="Completed" value={String(managementStats.completedProjects)} sub="Verified & closed" icon={CheckCircle2} accent="green" />
          <StatCard label="Cert pipeline" value={String(managementStats.certPipeline)} sub="Ready for evaluation" icon={Award} accent="amber" />
          <StatCard label="Est. impact" value={managementStats.estimatedImpact} sub="Annualised potential" icon={TrendingUp} accent="green" />
          <StatCard label="YTD realised" value={managementStats.ytdRealised} sub="Validated savings" icon={TrendingUp} accent="primary" />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="border-border lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-base">Realised business impact</CardTitle>
              <CardDescription>Cumulative validated savings, PKR millions (YTD)</CardDescription>
            </CardHeader>
            <CardContent>
              <ImpactTrendChart />
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-base">Projects by DMAIC phase</CardTitle>
              <CardDescription>Active portfolio distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <PhasePortfolioChart />
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="border-border lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-base">Impact by department</CardTitle>
              <CardDescription>Expected annualised impact, PKR millions</CardDescription>
            </CardHeader>
            <CardContent>
              <DeptImpactChart />
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-base">Certification pipeline</CardTitle>
              <CardDescription>Candidates by belt level</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              {certPipeline.map((row) => {
                const total = row.inProgress + row.ready + row.certified
                return (
                  <div key={row.belt} className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <BeltBadge belt={row.belt as never} />
                      <span className="text-xs text-muted-foreground">
                        {row.certified} certified · {row.ready} ready
                      </span>
                    </div>
                    <Progress value={(row.certified / total) * 100} />
                  </div>
                )
              })}
            </CardContent>
          </Card>
        </div>

        <Card className="border-border">
          <CardHeader>
            <div className="flex items-center gap-2">
              <AlertTriangle className="size-4 text-destructive" />
              <CardTitle className="text-base">At-risk projects</CardTitle>
            </div>
            <CardDescription>Projects flagged for management attention</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {atRisk.map((p) => (
              <div
                key={p.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-destructive/20 bg-destructive/5 p-4"
              >
                <div>
                  <p className="font-medium text-foreground">{p.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {p.department} · Lead {p.lead} · {p.phase} phase
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="secondary" className="font-normal">
                    {p.impact} at stake
                  </Badge>
                  <span className="text-xs text-muted-foreground">{p.nextAction}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  )
}
