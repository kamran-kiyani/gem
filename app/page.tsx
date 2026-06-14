import Link from "next/link"
import {
  GraduationCap,
  UserCog,
  BarChart3,
  ArrowRight,
  ShieldCheck,
  Bot,
  Workflow,
  Award,
} from "lucide-react"
import { Logo } from "@/components/logo"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { brand } from "@/lib/data"

const roles = [
  {
    href: "/participant",
    title: "Participant / Learner",
    desc: "Learn the DMAIC roadmap, complete your project and get exam-ready with an AI coach.",
    icon: GraduationCap,
    badge: "Green Belt demo",
  },
  {
    href: "/coach",
    title: "Coach / Master Black Belt",
    desc: "Review submissions, track teams across DMAIC phases and approve certifications.",
    icon: UserCog,
    badge: "14 participants",
  },
  {
    href: "/manager",
    title: "Program Manager / Management",
    desc: "See program-wide progress, certification pipeline and business impact at a glance.",
    icon: BarChart3,
    badge: "Leadership view",
  },
]

const features = [
  { icon: Bot, label: "AI project coaching" },
  { icon: Workflow, label: "Guided DMAIC roadmap" },
  { icon: ShieldCheck, label: "Tollgate readiness" },
  { icon: Award, label: "Certification tracking" },
]

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Logo variant="dark" />
        <div className="flex items-center gap-3">
          <span className="hidden text-sm text-muted-foreground sm:inline">Powered by</span>
          <Badge variant="outline" className="font-medium">
            {brand.client}
          </Badge>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-16 pt-8 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <Badge variant="outline" className="w-fit gap-1.5 border-chart-2/30 bg-chart-2/10 font-medium text-chart-2">
              <span className="size-1.5 rounded-full bg-current" />
              Lean Six Sigma · AI-enabled coaching
            </Badge>
            <h1 className="text-balance text-4xl font-semibold tracking-tight text-foreground lg:text-5xl">
              Train, coach, assess and certify your improvement teams
            </h1>
            <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
              {brand.tagline}. GEM Sigma Coach guides participants through real workplace projects and gives coaches
              and leadership full visibility into progress and impact.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-3 pt-2">
              {features.map((f) => (
                <div key={f.label} className="flex items-center gap-2 text-sm text-foreground">
                  <span className="flex size-7 items-center justify-center rounded-md bg-accent text-accent-foreground">
                    <f.icon className="size-4" />
                  </span>
                  {f.label}
                </div>
              ))}
            </div>
          </div>

          <Card className="border-border shadow-sm">
            <CardContent className="flex flex-col gap-4 p-6">
              <div className="flex flex-col gap-1">
                <h2 className="text-lg font-semibold text-foreground">Choose a demo experience</h2>
                <p className="text-sm text-muted-foreground">
                  Sample data shown for a {brand.sector.toLowerCase()} program at {brand.client}.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                {roles.map((role) => (
                  <Link key={role.href} href={role.href} className="group">
                    <div className="flex items-center gap-4 rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-accent/40">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <role.icon className="size-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-foreground">{role.title}</p>
                          <Badge variant="secondary" className="hidden text-[10px] font-normal sm:inline-flex">
                            {role.badge}
                          </Badge>
                        </div>
                        <p className="truncate text-sm text-muted-foreground">{role.desc}</p>
                      </div>
                      <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                    </div>
                  </Link>
                ))}
              </div>
              <Button render={<Link href="/participant" />} className="mt-1">
                Enter participant demo
                <ArrowRight data-icon="inline-end" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-5 text-sm text-muted-foreground sm:flex-row">
          <p>GEM Sigma Coach — Lean Machine. Prototype with demo data.</p>
          <p>DMAIC · Yellow / Green / Black Belt · Certification readiness</p>
        </div>
      </footer>
    </main>
  )
}
