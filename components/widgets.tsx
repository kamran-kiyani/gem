import type React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Check } from "lucide-react"
import { PHASES, type Phase, type PhaseStatus } from "@/lib/data"

export function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  accent = "primary",
}: {
  label: string
  value: string
  sub?: string
  icon: React.ComponentType<{ className?: string }>
  accent?: "primary" | "green" | "amber" | "blue"
}) {
  const accents: Record<string, string> = {
    primary: "bg-primary/10 text-primary",
    green: "bg-chart-2/10 text-chart-2",
    amber: "bg-chart-4/15 text-chart-4",
    blue: "bg-chart-3/10 text-chart-3",
  }
  return (
    <Card className="border-border">
      <CardContent className="flex items-start justify-between gap-3 p-5">
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="mt-1 text-2xl font-semibold tracking-tight text-foreground">{value}</p>
          {sub && <p className="mt-1 truncate text-xs text-muted-foreground">{sub}</p>}
        </div>
        <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-lg", accents[accent])}>
          <Icon className="size-5" />
        </span>
      </CardContent>
    </Card>
  )
}

const statusDot: Record<PhaseStatus, string> = {
  "Not Started": "bg-secondary text-muted-foreground border-border",
  "In Progress": "bg-chart-3 text-primary-foreground border-chart-3",
  "Ready for Review": "bg-chart-4 text-primary-foreground border-chart-4",
  Approved: "bg-chart-2 text-primary-foreground border-chart-2",
}

export function DmaicStepper({
  data,
  current,
}: {
  data: { phase: Phase; status: PhaseStatus }[]
  current?: Phase
}) {
  return (
    <div className="flex w-full items-center">
      {data.map((step, i) => {
        const done = step.status === "Approved"
        const active = step.phase === current || step.status === "In Progress"
        return (
          <div key={step.phase} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center gap-2">
              <span
                className={cn(
                  "flex size-9 items-center justify-center rounded-full border-2 text-xs font-semibold transition-colors",
                  done
                    ? "border-chart-2 bg-chart-2 text-primary-foreground"
                    : active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground",
                )}
              >
                {done ? <Check className="size-4" /> : i + 1}
              </span>
              <div className="flex flex-col items-center">
                <span className={cn("text-xs font-medium", active || done ? "text-foreground" : "text-muted-foreground")}>
                  {step.phase}
                </span>
              </div>
            </div>
            {i < data.length - 1 && (
              <div className={cn("mx-1 mb-6 h-0.5 flex-1 rounded", done ? "bg-chart-2" : "bg-border")} />
            )}
          </div>
        )
      })}
    </div>
  )
}

export { PHASES, statusDot }
