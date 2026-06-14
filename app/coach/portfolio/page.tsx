import { AppShell } from "@/components/app-shell"
import { PortfolioContent } from "@/components/portfolio-content"

export default function CoachPortfolioPage() {
  return (
    <AppShell role="coach" title="Project Portfolio" subtitle="All improvement projects across the program">
      <PortfolioContent />
    </AppShell>
  )
}
