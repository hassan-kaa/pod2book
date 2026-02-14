"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { StatusBadge } from "@/components/status-badge"
import type { Project } from "@/lib/constants"
import { cn } from "@/lib/utils"
import { Copy, Download, Eye, Rss, Upload, Video, LinkIcon } from "lucide-react"
import Link from "next/link"

interface ProjectCardProps {
  project: Project
  className?: string
}

const sourceIcons = {
  youtube: Video,
  rss: Rss,
  upload: Upload,
  url: LinkIcon,
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  const SourceIcon = sourceIcons[project.sourceType]
  const isCompleted = project.status === "completed"

  return (
    <Card className={cn("flex flex-col", className)}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-muted">
              <SourceIcon className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="truncate font-semibold leading-tight">{project.title}</h3>
              <p className="text-xs text-muted-foreground">{new Date(project.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
          <StatusBadge status={project.status} />
        </div>
      </CardHeader>
      <CardContent className="flex-1 pb-3">
        {project.status === "processing" && project.progress !== undefined && (
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Processing...</span>
              <span>{project.progress}%</span>
            </div>
            <Progress value={project.progress} className="h-1.5" />
          </div>
        )}
      </CardContent>
      <CardFooter className="gap-2 pt-0">
        <Button variant="outline" size="sm" className="flex-1 bg-transparent" asChild>
          <Link href={`/project/${project.id}`}>
            <Eye className="mr-1.5 h-3.5 w-3.5" />
            View
          </Link>
        </Button>
        <Button variant="outline" size="sm" disabled={!isCompleted}>
          <Download className="mr-1.5 h-3.5 w-3.5" />
          Download
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Copy className="h-3.5 w-3.5" />
          <span className="sr-only">Duplicate</span>
        </Button>
      </CardFooter>
    </Card>
  )
}
