import { AppShell } from "@/components/app-shell"
import { ExamContent } from "./exam-content"

export default function ExamPage() {
  return (
    <AppShell role="participant" title="Exam Preparation" subtitle="Green Belt certification readiness">
      <ExamContent />
    </AppShell>
  )
}
