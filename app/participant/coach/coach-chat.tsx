"use client"

import { useState, useRef, useEffect } from "react"
import { Send, Sparkles, Wrench, FileWarning, ArrowRightCircle, Bot } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import { suggestedPrompts, chatSeed, aiContext } from "@/lib/data"

type Msg = { role: "coach" | "user"; text: string }

const cannedReply =
  "Great question. Based on your current Analyze phase for the Lab Testing Turnaround project, here's my recommendation: focus on validating your top Pareto causes with a hypothesis test, then capture the result as evidence. I've added a suggested next step to your context panel. Would you like me to draft the cause categories or outline the test?"

export function CoachChat() {
  const [messages, setMessages] = useState<Msg[]>(chatSeed)
  const [input, setInput] = useState("")
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  function send(text: string) {
    const value = text.trim()
    if (!value) return
    setMessages((m) => [...m, { role: "user", text: value }])
    setInput("")
    setTimeout(() => {
      setMessages((m) => [...m, { role: "coach", text: cannedReply }])
    }, 600)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Chat */}
      <Card className="flex h-[calc(100vh-12rem)] flex-col border-border lg:col-span-2">
        <CardHeader className="border-b border-border">
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Bot className="size-5" />
            </span>
            <div>
              <CardTitle className="text-base">Ask GEM Sigma Coach</CardTitle>
              <p className="text-xs text-muted-foreground">AI guidance tuned to your project & belt level</p>
            </div>
            <Badge variant="outline" className="ml-auto gap-1.5 border-chart-2/30 bg-chart-2/10 text-chart-2">
              <span className="size-1.5 rounded-full bg-current" />
              Online
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="flex-1 overflow-y-auto p-5">
          <div className="flex flex-col gap-5">
            {messages.map((m, i) => (
              <div key={i} className={cn("flex gap-3", m.role === "user" && "flex-row-reverse")}>
                <Avatar className="size-8 shrink-0">
                  <AvatarFallback
                    className={cn(
                      "text-xs font-semibold",
                      m.role === "coach" ? "bg-primary text-primary-foreground" : "bg-chart-2 text-primary-foreground",
                    )}
                  >
                    {m.role === "coach" ? <Bot className="size-4" /> : "AK"}
                  </AvatarFallback>
                </Avatar>
                <div
                  className={cn(
                    "max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                    m.role === "coach"
                      ? "rounded-tl-sm bg-secondary text-foreground"
                      : "rounded-tr-sm bg-primary text-primary-foreground",
                  )}
                >
                  {m.text}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>
        </CardContent>

        <div className="border-t border-border p-4">
          <div className="mb-3 flex flex-wrap gap-2">
            {suggestedPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => send(prompt)}
                className="flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:bg-accent/40 hover:text-foreground"
              >
                <Sparkles className="size-3 text-chart-2" />
                {prompt}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              send(input)
            }}
            className="flex items-center gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about tools, templates, or exam prep…"
              className="h-10 flex-1 rounded-md border border-input bg-card px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
            />
            <Button type="submit" size="icon" aria-label="Send message">
              <Send className="size-4" />
            </Button>
          </form>
        </div>
      </Card>

      {/* Context panel */}
      <div className="flex flex-col gap-4">
        <Card className="border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Current DMAIC phase</CardTitle>
          </CardHeader>
          <CardContent>
            <Badge className="bg-primary text-primary-foreground">{aiContext.phase}</Badge>
            <p className="mt-2 text-xs text-muted-foreground">
              Identify and validate the root causes of the lab testing delays.
            </p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Wrench className="size-4 text-chart-3" />
              <CardTitle className="text-sm">Recommended tools</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {aiContext.recommendedTools.map((tool) => (
              <Badge key={tool} variant="outline" className="border-chart-3/30 bg-chart-3/10 font-normal text-chart-3">
                {tool}
              </Badge>
            ))}
          </CardContent>
        </Card>

        <Card className="border-destructive/30 bg-destructive/5">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <FileWarning className="size-4 text-destructive" />
              <CardTitle className="text-sm">Missing project evidence</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {aiContext.missingEvidence.map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-foreground">
                <span className="size-1.5 rounded-full bg-destructive" />
                {item}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-chart-2/30 bg-chart-2/5">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <ArrowRightCircle className="size-4 text-chart-2" />
              <CardTitle className="text-sm">Next best action</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-foreground">{aiContext.nextBestAction}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
