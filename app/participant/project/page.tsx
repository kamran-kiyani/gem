import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { Workspace } from "./workspace"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { currentParticipant as p } from "@/lib/data"

export default function ProjectWorkspacePage() {
  return (
    <AppShell
      role="participant"
      title={p.project.title}
      subtitle={`${p.project.id} · DMAIC project workspace`}
      action={
        <Button render={<Link href="/participant/charter" />} variant="outline">
          View charter
          <ArrowRight data-icon="inline-end" />
        </Button>
      }
    >
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <Badge variant="outline" className="font-normal">
          Department: {p.department}
        </Badge>
        <Badge variant="outline" className="font-normal">
          Lead: {p.name}
        </Badge>
        <Badge variant="outline" className="font-normal">
          Coach: {p.coach}
        </Badge>
        <Badge variant="outline" className="font-normal">
          Impact: {p.project.expectedImpact}
        </Badge>
      </div>
      <Workspace />
    </AppShell>
  )
}
