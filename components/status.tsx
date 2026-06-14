import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import type { PhaseStatus, Belt } from "@/lib/data"

export function StatusBadge({ status }: { status: PhaseStatus }) {
  const map: Record<PhaseStatus, string> = {
    "Not Started": "border-border bg-secondary text-muted-foreground",
    "In Progress": "border-chart-3/30 bg-chart-3/10 text-chart-3",
    "Ready for Review": "border-chart-4/40 bg-chart-4/15 text-chart-4",
    Approved: "border-chart-2/30 bg-chart-2/10 text-chart-2",
  }
  return (
    <Badge variant="outline" className={cn("gap-1.5 font-medium", map[status])}>
      <span className="size-1.5 rounded-full bg-current" />
      {status}
    </Badge>
  )
}

export function BeltBadge({ belt }: { belt: Belt }) {
  const map: Record<Belt, string> = {
    "Yellow Belt": "border-chart-4/40 bg-chart-4/15 text-chart-4",
    "Green Belt": "border-chart-2/30 bg-chart-2/10 text-chart-2",
    "Black Belt": "border-foreground/20 bg-foreground/10 text-foreground",
  }
  return (
    <Badge variant="outline" className={cn("font-medium", map[belt])}>
      {belt}
    </Badge>
  )
}

export function RiskBadge({ risk }: { risk: string }) {
  if (risk === "at-risk") {
    return (
      <Badge variant="outline" className="gap-1.5 border-destructive/30 bg-destructive/10 font-medium text-destructive">
        <span className="size-1.5 rounded-full bg-current" />
        At Risk
      </Badge>
    )
  }
  return (
    <Badge variant="outline" className="gap-1.5 border-chart-2/30 bg-chart-2/10 font-medium text-chart-2">
      <span className="size-1.5 rounded-full bg-current" />
      On Track
    </Badge>
  )
}
