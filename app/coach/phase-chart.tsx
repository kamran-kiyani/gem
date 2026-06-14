"use client"

import { Bar, BarChart, XAxis, YAxis, CartesianGrid } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { coachPhaseDistribution } from "@/lib/data"

const chartConfig = {
  count: { label: "Projects", color: "var(--chart-1)" },
}

export function PhaseChart() {
  return (
    <ChartContainer config={chartConfig} className="h-[200px] w-full">
      <BarChart data={coachPhaseDistribution} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="var(--border)" />
        <XAxis dataKey="phase" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} />
        <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} allowDecimals={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="count" fill="var(--color-count)" radius={[4, 4, 0, 0]} barSize={44} />
      </BarChart>
    </ChartContainer>
  )
}
