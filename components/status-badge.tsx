import { Badge } from "@/components/ui/badge"
import type { ProjectStatus } from "@/lib/constants"
import { cn } from "@/lib/utils"

interface StatusBadgeProps {
  status: ProjectStatus
  className?: string
}

const statusConfig: Record<
  ProjectStatus,
  { label: string; variant: "default" | "secondary" | "destructive" | "outline"; className: string }
> = {
  draft: {
    label: "Draft",
    variant: "secondary",
    className: "bg-muted text-muted-foreground",
  },
  queued: {
    label: "Queued",
    variant: "outline",
    className: "border-info text-info bg-info/10",
  },
  processing: {
    label: "Processing",
    variant: "default",
    className: "bg-warning/20 text-warning border-warning/50",
  },
  completed: {
    label: "Completed",
    variant: "default",
    className: "bg-success/20 text-success border-success/50",
  },
  failed: {
    label: "Failed",
    variant: "destructive",
    className: "bg-destructive/20 text-destructive border-destructive/50",
  },
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status]

  return (
    <Badge variant="outline" className={cn(config.className, className)}>
      {config.label}
    </Badge>
  )
}
