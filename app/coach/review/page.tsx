import {
  FileText,
  ImageIcon,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Check,
  Award,
  Paperclip,
} from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { BeltBadge } from "@/components/status"
import { reviewProject as r } from "@/lib/data"

export default function ProjectReviewPage() {
  return (
    <AppShell
      role="coach"
      title="Project Review"
      subtitle={`${r.id} · ${r.phase} phase tollgate`}
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
          {/* Team + summary */}
          <Card className="border-border">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <CardTitle>{r.name}</CardTitle>
                  <CardDescription>
                    {r.team} · Lead: {r.lead}
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <BeltBadge belt={r.belt} />
                  <Badge variant="secondary" className="font-normal">
                    {r.phase} phase
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">{r.summary}</p>
            </CardContent>
          </Card>

          {/* Evidence */}
          <Card className="border-border">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Paperclip className="size-4 text-muted-foreground" />
                <CardTitle className="text-base">Submitted templates & evidence</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {r.evidence.map((e) => (
                <div key={e.name} className="flex items-center gap-3 rounded-lg border border-border p-3">
                  <span className="flex size-9 items-center justify-center rounded-md bg-primary/10 text-primary">
                    {e.name.endsWith(".png") ? <ImageIcon className="size-4" /> : <FileText className="size-4" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground">{e.name}</p>
                    <p className="text-xs text-muted-foreground">{e.type}</p>
                  </div>
                  <Badge variant="outline" className="border-chart-2/30 bg-chart-2/10 text-chart-2">
                    {e.status}
                  </Badge>
                  <Button variant="ghost" size="sm">
                    View
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Coach comment */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-base">Coach comment</CardTitle>
              <CardDescription>Provide feedback before making a decision</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <Textarea
                rows={4}
                defaultValue="Strong baseline work on Line 3. Before I can approve the Measure tollgate, please make the goal statement measurable (target % downtime) and stratify the downtime data by shift."
                className="resize-none"
              />
              <div className="flex flex-wrap gap-3">
                <Button variant="outline">
                  <RotateCcw data-icon="inline-start" />
                  Request Revision
                </Button>
                <Button className="bg-chart-2 text-primary-foreground hover:bg-chart-2/90">
                  <Check data-icon="inline-start" />
                  Approve Phase
                </Button>
                <Button variant="outline" className="border-primary/40 text-primary hover:bg-primary/5">
                  <Award data-icon="inline-start" />
                  Mark Ready for Certification
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* AI quality review */}
        <div className="flex flex-col gap-6">
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="size-4 text-primary" />
                <CardTitle className="text-sm">AI quality review</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex items-end justify-between">
                <span className="text-3xl font-semibold text-foreground">{r.aiReview.score}%</span>
                <Badge variant="outline" className="border-chart-2/30 bg-chart-2/10 text-chart-2">
                  Good quality
                </Badge>
              </div>
              <Progress value={r.aiReview.score} />

              <Separator />

              <div className="flex flex-col gap-2">
                <p className="text-sm font-medium text-chart-2">Strengths</p>
                {r.aiReview.strengths.map((s) => (
                  <div key={s} className="flex items-start gap-2 text-sm text-foreground">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-chart-2" />
                    {s}
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-2">
                <p className="text-sm font-medium text-chart-4">Concerns</p>
                {r.aiReview.concerns.map((c) => (
                  <div key={c} className="flex items-start gap-2 text-sm text-foreground">
                    <AlertTriangle className="mt-0.5 size-4 shrink-0 text-chart-4" />
                    {c}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  )
}
