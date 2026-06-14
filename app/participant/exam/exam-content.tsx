"use client"

import { Bar, BarChart, XAxis, YAxis, Cell } from "recharts"
import { GraduationCap, AlertTriangle, Play, BookOpen, CheckCircle2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { cn } from "@/lib/utils"
import { examTopics, practiceQuizzes, currentParticipant as p } from "@/lib/data"

const chartConfig = {
  mastery: { label: "Mastery", color: "var(--chart-1)" },
}

const revisionPath = [
  { step: "Control Plans & SPC", note: "Lowest mastery — start here", done: false },
  { step: "Root Cause Analysis", note: "Review fishbone & 5-why drills", done: false },
  { step: "Data Collection methods", note: "Practice sampling questions", done: false },
  { step: "Full Green Belt mock exam", note: "Simulate 90-minute timed test", done: false },
]

function quizStatusStyle(status: string) {
  switch (status) {
    case "Mastered":
      return "border-chart-2/30 bg-chart-2/10 text-chart-2"
    case "In Progress":
      return "border-chart-3/30 bg-chart-3/10 text-chart-3"
    case "Needs Work":
      return "border-chart-4/40 bg-chart-4/15 text-chart-4"
    default:
      return "border-border bg-secondary text-muted-foreground"
  }
}

export function ExamContent() {
  const weakTopics = examTopics.filter((t) => t.mastery < 65)
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="border-primary/20 bg-primary text-primary-foreground lg:col-span-1">
          <CardContent className="flex flex-col gap-3 p-6">
            <div className="flex items-center gap-2">
              <GraduationCap className="size-5" />
              <span className="text-sm font-medium">Green Belt exam readiness</span>
            </div>
            <p className="text-5xl font-semibold tracking-tight">{p.examReadiness}%</p>
            <Progress value={p.examReadiness} className="bg-primary-foreground/20 [&>[data-slot=progress-indicator]]:bg-primary-foreground" />
            <p className="text-sm text-primary-foreground/80">
              You need 80% across all topics to be exam-ready. Focus on your 2 weakest areas.
            </p>
            <Button variant="secondary" className="mt-1 w-fit bg-primary-foreground text-primary hover:bg-primary-foreground/90">
              <Play data-icon="inline-start" />
              Start full mock exam
            </Button>
          </CardContent>
        </Card>

        <Card className="border-border lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Topic mastery</CardTitle>
            <CardDescription>Your readiness across the Green Belt body of knowledge</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[220px] w-full">
              <BarChart data={examTopics} layout="vertical" margin={{ left: 8, right: 16 }}>
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis
                  type="category"
                  dataKey="topic"
                  width={130}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="mastery" radius={[0, 4, 4, 0]} barSize={20}>
                  {examTopics.map((t, i) => (
                    <Cell
                      key={i}
                      fill={t.mastery >= 80 ? "var(--chart-2)" : t.mastery >= 65 ? "var(--chart-1)" : "var(--chart-4)"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="border-border lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Practice quizzes</CardTitle>
            <CardDescription>Sharpen each area with focused question sets</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            {practiceQuizzes.map((q) => (
              <div key={q.id} className="flex flex-col gap-3 rounded-lg border border-border p-4">
                <div className="flex items-start justify-between gap-2">
                  <span className="flex size-9 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <BookOpen className="size-4" />
                  </span>
                  <Badge variant="outline" className={cn("font-normal", quizStatusStyle(q.status))}>
                    {q.status}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{q.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {q.questions} questions · Best score {q.best}%
                  </p>
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  <Play data-icon="inline-start" />
                  {q.best > 0 ? "Retake quiz" : "Start quiz"}
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="flex flex-col gap-6">
          <Card className="border-destructive/30 bg-destructive/5">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="size-4 text-destructive" />
                <CardTitle className="text-sm">Weak areas</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {weakTopics.map((t) => (
                <div key={t.topic} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-foreground">{t.topic}</span>
                    <span className="text-destructive">{t.mastery}%</span>
                  </div>
                  <Progress value={t.mastery} />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Recommended revision path</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {revisionPath.map((r, i) => (
                <div key={r.step} className="flex items-start gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-xs font-medium text-muted-foreground">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-foreground">{r.step}</p>
                    <p className="text-xs text-muted-foreground">{r.note}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
