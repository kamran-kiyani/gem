import { FolderKanban, TrendingUp, Layers, AlertTriangle } from "lucide-react"
import { StatCard } from "@/components/widgets"
import { ProjectTable } from "@/components/project-table"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { projects } from "@/lib/data"

export function PortfolioContent() {
  const atRisk = projects.filter((p) => p.risk === "at-risk").length
  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Total projects" value={String(projects.length)} sub="Across 6 departments" icon={FolderKanban} accent="primary" />
        <StatCard label="Combined impact" value="PKR 131M" sub="Expected annualised" icon={TrendingUp} accent="green" />
        <StatCard label="In Improve/Control" value="2" sub="Nearing completion" icon={Layers} accent="blue" />
        <StatCard label="At risk" value={String(atRisk)} sub="Need attention" icon={AlertTriangle} accent="amber" />
      </div>

      <Card className="border-border">
        <CardHeader>
          <CardTitle className="text-base">Improvement project portfolio</CardTitle>
          <CardDescription>
            Department, belt level, project lead, DMAIC phase, status, expected impact and coach
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <ProjectTable showRisk />
        </CardContent>
      </Card>
    </div>
  )
}
