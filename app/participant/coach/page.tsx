import { AppShell } from "@/components/app-shell"
import { CoachChat } from "./coach-chat"

export default function AskCoachPage() {
  return (
    <AppShell role="participant" title="Ask GEM Sigma Coach" subtitle="AI-guided support for your Lean Six Sigma project">
      <CoachChat />
    </AppShell>
  )
}
