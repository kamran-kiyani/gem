import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { StatusBadge, BeltBadge, RiskBadge } from "@/components/status"
import { projects } from "@/lib/data"

export function ProjectTable({ showRisk = false }: { showRisk?: boolean }) {
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="min-w-[200px]">Project</TableHead>
            <TableHead>Department</TableHead>
            <TableHead>Belt</TableHead>
            <TableHead>Lead</TableHead>
            <TableHead>Phase</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Impact</TableHead>
            {showRisk ? <TableHead>Risk</TableHead> : <TableHead>Coach</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {projects.map((proj) => (
            <TableRow key={proj.id}>
              <TableCell>
                <div className="flex flex-col">
                  <span className="font-medium text-foreground">{proj.name}</span>
                  <span className="text-xs text-muted-foreground">{proj.id} · {proj.nextAction}</span>
                </div>
              </TableCell>
              <TableCell className="text-muted-foreground">{proj.department}</TableCell>
              <TableCell>
                <BeltBadge belt={proj.belt} />
              </TableCell>
              <TableCell className="text-muted-foreground">{proj.lead}</TableCell>
              <TableCell>
                <Badge variant="secondary" className="font-normal">
                  {proj.phase}
                </Badge>
              </TableCell>
              <TableCell>
                <StatusBadge status={proj.status} />
              </TableCell>
              <TableCell className="text-right font-medium text-foreground">{proj.impact}</TableCell>
              {showRisk ? (
                <TableCell>
                  <RiskBadge risk={proj.risk} />
                </TableCell>
              ) : (
                <TableCell className="text-muted-foreground">{proj.coach}</TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
