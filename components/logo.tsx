import { cn } from "@/lib/utils"

export function Logo({
  className,
  showText = true,
  variant = "light",
}: {
  className?: string
  showText?: boolean
  variant?: "light" | "dark"
}) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div className="relative flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary">
        <div className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="size-5 text-primary-foreground" fill="none" aria-hidden="true">
            <path
              d="M3 17.5 9 11l4 4 8-8.5"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="9" cy="11" r="1.6" fill="currentColor" />
            <circle cx="13" cy="15" r="1.6" fill="currentColor" />
          </svg>
        </div>
        <span className="absolute -bottom-1 -right-1 size-3.5 rounded-full border-2 border-card bg-chart-2" />
      </div>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className={cn("text-sm font-semibold tracking-tight", variant === "dark" ? "text-foreground" : "text-sidebar-foreground")}>
            GEM Sigma Coach
          </span>
          <span className={cn("text-[11px]", variant === "dark" ? "text-muted-foreground" : "text-sidebar-foreground/60")}>
            Lean Machine
          </span>
        </div>
      )}
    </div>
  )
}
