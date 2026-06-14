import { AppShell } from "@/components/app-shell"
import { PortfolioContent } from "@/components/portfolio-content"

export default function ManagerPortfolioPage() {
  return (
    <AppShell
      role="manager"
      title="Project Portfolio"
      subtitle="All improvement projects across the program"
    >
      <PortfolioContent />
    </AppShell>
  )
}
