import { Sparkles, CheckCircle2, AlertTriangle, Save } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { charterData, charterAiSuggestions } from "@/lib/data"

const fields: { label: string; key: keyof typeof charterData; long?: boolean }[] = [
  { label: "Project title", key: "title" },
  { label: "Business problem", key: "businessProblem", long: true },
  { label: "Problem statement", key: "problemStatement", long: true },
  { label: "Goal statement", key: "goalStatement", long: true },
  { label: "Scope", key: "scope", long: true },
  { label: "Process owner", key: "processOwner" },
  { label: "Project sponsor", key: "projectSponsor" },
  { label: "Expected benefit", key: "expectedBenefit" },
  { label: "Baseline metric", key: "baselineMetric" },
  { label: "Target metric", key: "targetMetric" },
]

export default function CharterPage() {
  return (
    <AppShell
      role="participant"
      title="Project Charter"
      subtitle="Guided template — Define phase"
      action={
        <Button>
          <Save data-icon="inline-start" />
          Save charter
        </Button>
      }
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="border-border lg:col-span-2">
          <CardHeader>
            <CardTitle>Charter details</CardTitle>
            <CardDescription>Fields marked by the AI panel need attention before tollgate review</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            {fields.map((f) => (
              <div key={f.key} className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-foreground">{f.label}</label>
                {f.long ? (
                  <Textarea defaultValue={charterData[f.key]} rows={3} className="resize-none" />
                ) : (
                  <Input defaultValue={charterData[f.key]} />
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="flex flex-col gap-4">
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="size-4 text-primary" />
                <CardTitle className="text-sm">AI charter review</CardTitle>
              </div>
              <CardDescription>Suggestions to strengthen your charter</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {charterAiSuggestions.map((s) => (
                <div
                  key={s.field}
                  className={cn(
                    "flex flex-col gap-1.5 rounded-lg border p-3",
                    s.severity === "good"
                      ? "border-chart-2/30 bg-chart-2/5"
                      : "border-chart-4/40 bg-chart-4/5",
                  )}
                >
                  <div className="flex items-center gap-2">
                    {s.severity === "good" ? (
                      <CheckCircle2 className="size-4 text-chart-2" />
                    ) : (
                      <AlertTriangle className="size-4 text-chart-4" />
                    )}
                    <span className="text-sm font-medium text-foreground">{s.field}</span>
                    <Badge
                      variant="outline"
                      className={cn(
                        "ml-auto text-[10px] font-normal",
                        s.severity === "good"
                          ? "border-chart-2/30 bg-chart-2/10 text-chart-2"
                          : "border-chart-4/40 bg-chart-4/15 text-chart-4",
                      )}
                    >
                      {s.severity === "good" ? "Looks good" : "Needs work"}
                    </Badge>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              ))}
              <Button variant="outline" size="sm" className="mt-1">
                <Sparkles data-icon="inline-start" />
                Re-run AI review
              </Button>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="flex flex-col gap-2 p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Charter quality score</span>
                <span className="text-2xl font-semibold text-foreground">86%</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Resolve the 2 flagged items to reach a tollgate-ready score of 95%+.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  )
}
