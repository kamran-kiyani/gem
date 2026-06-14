"use client"

import {
  CheckCircle2,
  Circle,
  FileText,
  Sparkles,
  Upload,
  MessageSquare,
  Target,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { StatusBadge } from "@/components/status"
import { PHASES, phaseDetails, currentParticipant as p } from "@/lib/data"

export function Workspace() {
  return (
    <Tabs defaultValue="Analyze" className="gap-6">
      <TabsList className="h-auto w-full flex-wrap justify-start gap-1 bg-secondary p-1">
        {PHASES.map((phase) => (
          <TabsTrigger key={phase} value={phase} className="flex-1 data-[state=active]:bg-card">
            {phase}
          </TabsTrigger>
        ))}
      </TabsList>

      {PHASES.map((phase) => {
        const detail = phaseDetails[phase]
        const completed = detail.checklist.filter((c) => c.done).length
        return (
          <TabsContent key={phase} value={phase} className="flex flex-col gap-6">
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="flex flex-col gap-6 lg:col-span-2">
                <Card className="border-border">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <Target className="size-4 text-primary" />
                        <CardTitle className="text-base">{phase} — phase objective</CardTitle>
                      </div>
                      <StatusBadge status={detail.status} />
                    </div>
                    <CardDescription className="pt-1">{detail.objective}</CardDescription>
                  </CardHeader>
                </Card>

                <Card className="border-border">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">Checklist</CardTitle>
                      <span className="text-sm text-muted-foreground">
                        {completed}/{detail.checklist.length} complete
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-1">
                    {detail.checklist.map((item) => (
                      <div key={item.label} className="flex items-center gap-3 rounded-md px-2 py-2 hover:bg-secondary/60">
                        {item.done ? (
                          <CheckCircle2 className="size-5 shrink-0 text-chart-2" />
                        ) : (
                          <Circle className="size-5 shrink-0 text-muted-foreground/50" />
                        )}
                        <span className={item.done ? "text-sm text-muted-foreground line-through" : "text-sm text-foreground"}>
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="text-base">Required templates</CardTitle>
                    <CardDescription>Complete and attach the templates for this phase</CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-3 sm:grid-cols-2">
                    {detail.templates.map((tpl) => (
                      <div key={tpl} className="flex items-center gap-3 rounded-lg border border-border p-3">
                        <span className="flex size-9 items-center justify-center rounded-md bg-primary/10 text-primary">
                          <FileText className="size-4" />
                        </span>
                        <span className="flex-1 text-sm font-medium text-foreground">{tpl}</span>
                        <Button variant="ghost" size="sm">
                          Open
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Right column */}
              <div className="flex flex-col gap-6">
                <Card className="border-primary/20 bg-primary/5">
                  <CardContent className="flex flex-col gap-3 p-5">
                    <div className="flex items-center gap-2">
                      <Sparkles className="size-4 text-primary" />
                      <p className="text-sm font-semibold text-foreground">AI guidance</p>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Need help with the {phase} phase? Ask GEM Sigma Coach which tool fits, or request a review of your
                      evidence.
                    </p>
                    <Button size="sm" className="w-full">
                      <Sparkles data-icon="inline-start" />
                      Get AI guidance
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border-border">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2">
                      <Upload className="size-4 text-muted-foreground" />
                      <CardTitle className="text-sm">Evidence upload</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border bg-secondary/40 px-4 py-8 text-center">
                      <Upload className="size-6 text-muted-foreground" />
                      <p className="text-sm font-medium text-foreground">Drag files or click to upload</p>
                      <p className="text-xs text-muted-foreground">PDF, XLSX, PNG up to 25MB</p>
                      <Button variant="outline" size="sm" className="mt-1">
                        Choose files
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="size-4 text-muted-foreground" />
                      <CardTitle className="text-sm">Coach comments</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-3">
                      <Avatar className="size-8 shrink-0">
                        <AvatarFallback className="bg-primary text-xs font-semibold text-primary-foreground">
                          BA
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-foreground">{p.coach}</span>
                          <span className="text-xs text-muted-foreground">Master Black Belt</span>
                        </div>
                        <p className="mt-1 rounded-lg rounded-tl-sm bg-secondary p-3 text-sm leading-relaxed text-foreground">
                          {detail.coachComment}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        )
      })}
    </Tabs>
  )
}
