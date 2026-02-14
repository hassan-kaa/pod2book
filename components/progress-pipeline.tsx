import { PIPELINE_STEPS, type PipelineStep, type ProjectStatus } from "@/lib/constants"
import { cn } from "@/lib/utils"
import { Check, Circle, Loader2 } from "lucide-react"

interface ProgressPipelineProps {
  currentStep?: PipelineStep
  status: ProjectStatus
  className?: string
}

export function ProgressPipeline({ currentStep, status, className }: ProgressPipelineProps) {
  const currentIndex = currentStep ? PIPELINE_STEPS.findIndex((s) => s.id === currentStep) : -1

  const getStepState = (index: number) => {
    if (status === "completed") return "completed"
    if (status === "failed" && index === currentIndex) return "failed"
    if (index < currentIndex) return "completed"
    if (index === currentIndex) return "active"
    return "pending"
  }

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      {PIPELINE_STEPS.map((step, index) => {
        const state = getStepState(index)
        return (
          <div key={step.id} className="flex items-center gap-3">
            <div
              className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                state === "completed" && "border-success bg-success text-background",
                state === "active" && "border-primary bg-primary/20 text-primary",
                state === "failed" && "border-destructive bg-destructive/20 text-destructive",
                state === "pending" && "border-muted bg-muted/50 text-muted-foreground",
              )}
            >
              {state === "completed" ? (
                <Check className="h-4 w-4" />
              ) : state === "active" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Circle className="h-3 w-3" />
              )}
            </div>
            <span
              className={cn(
                "text-sm font-medium",
                state === "completed" && "text-success",
                state === "active" && "text-primary",
                state === "failed" && "text-destructive",
                state === "pending" && "text-muted-foreground",
              )}
            >
              {step.label}
            </span>
          </div>
        )
      })}
    </div>
  )
}
