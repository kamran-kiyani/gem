import { CheckCircle2, XCircle, Sparkles, Send, ShieldCheck } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { tollgateChecklist as t } from "@/lib/data"

export default function TollgatePage() {
  const completed = t.items.filter((i) => i.done)
  const missing = t.items.filter((i) => !i.done)

  return (
    <AppShell
      role="participant"
      title="Tollgate Readiness"
      subtitle={`${t.phase} phase review checklist`}
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <Card className="border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Readiness checklist</CardTitle>
                  <CardDescription>
                    {completed.length} of {t.items.length} items complete
                  </CardDescription>
                </div>
                <Badge variant="outline" className="border-chart-4/40 bg-chart-4/15 text-chart-4">
                  {t.coachStatus}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <div>
                <p className="mb-2 text-sm font-medium text-chart-2">Completed items</p>
                <div className="flex flex-col gap-1">
                  {completed.map((item) => (
                    <div key={item.label} className="flex items-center gap-3 rounded-md px-2 py-2">
                      <CheckCircle2 className="size-5 shrink-0 text-chart-2" />
                      <span className="text-sm text-foreground">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <Separator />
              <div>
                <p className="mb-2 text-sm font-medium text-destructive">Missing items</p>
                <div className="flex flex-col gap-1">
                  {missing.map((item) => (
                    <div key={item.label} className="flex items-center gap-3 rounded-md px-2 py-2">
                      <XCircle className="size-5 shrink-0 text-destructive" />
                      <span className="text-sm text-foreground">{item.label}</span>
                      <Button variant="ghost" size="sm" className="ml-auto">
                        Resolve
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col gap-4">
          <Card className="border-border">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="size-4 text-primary" />
                <CardTitle className="text-sm">AI review score</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <div className="flex items-end justify-between">
                <span className="text-3xl font-semibold text-foreground">{t.aiScore}%</span>
                <Badge variant="outline" className="border-chart-4/40 bg-chart-4/15 text-chart-4">
                  Not yet ready
                </Badge>
              </div>
              <Progress value={t.aiScore} />
              <p className="text-xs text-muted-foreground">
                Complete the Fishbone diagram and hypothesis testing to reach the 85% threshold for review.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-muted-foreground" />
                <CardTitle className="text-sm">Coach approval status</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Reviewer</span>
                <span className="font-medium text-foreground">Bilal Ahmed</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Status</span>
                <Badge variant="outline" className="border-border bg-secondary text-muted-foreground">
                  Awaiting submission
                </Badge>
              </div>
              <Separator />
              <Button className="w-full">
                <Send data-icon="inline-start" />
                Submit for Coach Review
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                You can submit even with open items, but readiness below 85% may be returned.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  )
}
