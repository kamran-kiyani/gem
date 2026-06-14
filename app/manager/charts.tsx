"use client"

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { impactTrend, projectsByDept, phasePortfolio } from "@/lib/data"

const PHASE_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
]

export function ImpactTrendChart() {
  return (
    <ChartContainer
      config={{ impact: { label: "Realised Impact (PKR M)", color: "var(--chart-2)" } }}
      className="h-[240px] w-full"
    >
      <AreaChart data={impactTrend} margin={{ left: 4, right: 8, top: 8 }}>
        <defs>
          <linearGradient id="fillImpact" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--chart-2)" stopOpacity={0.35} />
            <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis tickLine={false} axisLine={false} tickMargin={8} width={32} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Area
          dataKey="impact"
          type="monotone"
          stroke="var(--chart-2)"
          strokeWidth={2}
          fill="url(#fillImpact)"
        />
      </AreaChart>
    </ChartContainer>
  )
}

export function DeptImpactChart() {
  return (
    <ChartContainer
      config={{ impact: { label: "Impact (PKR M)", color: "var(--chart-1)" } }}
      className="h-[240px] w-full"
    >
      <BarChart data={projectsByDept} margin={{ left: 4, right: 8, top: 8 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="dept" tickLine={false} axisLine={false} tickMargin={8} fontSize={11} />
        <YAxis tickLine={false} axisLine={false} tickMargin={8} width={32} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="impact" fill="var(--chart-1)" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ChartContainer>
  )
}

export function PhasePortfolioChart() {
  return (
    <ChartContainer
      config={{ count: { label: "Projects" } }}
      className="mx-auto aspect-square h-[240px]"
    >
      <PieChart>
        <ChartTooltip content={<ChartTooltipContent nameKey="phase" />} />
        <Pie data={phasePortfolio} dataKey="count" nameKey="phase" innerRadius={55} strokeWidth={3}>
          {phasePortfolio.map((entry, i) => (
            <Cell key={entry.phase} fill={PHASE_COLORS[i % PHASE_COLORS.length]} />
          ))}
        </Pie>
      </PieChart>
    </ChartContainer>
  )
}
