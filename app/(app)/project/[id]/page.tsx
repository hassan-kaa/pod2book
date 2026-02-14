"use client"

import { use, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Skeleton } from "@/components/ui/skeleton"
import { ChapterDrawer } from "@/components/chapter-drawer"
import { ProgressPipeline } from "@/components/progress-pipeline"
import { StatusBadge } from "@/components/status-badge"
import { MOCK_PROJECTS } from "@/lib/constants"
import { Clock, Download, ExternalLink, File, FileJson, FileText, RefreshCw } from "lucide-react"

interface PageProps {
  params: Promise<{ id: string }>
}

// Mock chapters data
const MOCK_CHAPTERS = [
  {
    id: "ch_1",
    title: "Introduction: The Power of Habits",
    summary:
      "An exploration of why habits matter and how they shape our daily lives. The speaker introduces key concepts that will be discussed throughout.",
    content:
      "Welcome to today's episode. We're going to be talking about something that affects every single one of us, every single day - our habits. Now, you might think you know everything there is to know about habits, but I promise you, by the end of this conversation, you're going to see them in a completely different light.\n\nLet me start with a question: How much of your day do you think is driven by habit versus conscious decision? If you guessed somewhere around 40%, you'd be right on target. That's nearly half of our daily actions happening on autopilot.\n\nThis isn't necessarily a bad thing. In fact, it's a feature, not a bug. Our brains evolved this way to conserve energy for more important decisions.",
    startTime: "00:00",
    endTime: "08:32",
  },
  {
    id: "ch_2",
    title: "The Habit Loop Explained",
    summary:
      "A deep dive into the neurological mechanism behind habits - the cue, routine, and reward cycle that governs automatic behaviors.",
    content:
      "Now let's get into the mechanics. Every habit follows what researchers call 'the habit loop.' It consists of three parts: the cue, the routine, and the reward.\n\nThe cue is the trigger that initiates the behavior. It could be a time of day, an emotional state, a location, or even the presence of certain people. For example, walking past a coffee shop might trigger the urge for a latte.\n\nThe routine is the behavior itself - the actual habit you perform. This is what most people focus on when they try to change habits, but as we'll see, that's often putting the cart before the horse.\n\nFinally, the reward is what your brain gets out of it. This is crucial because it's the reward that tells your brain 'this loop is worth remembering for the future.'",
    startTime: "08:33",
    endTime: "18:45",
  },
  {
    id: "ch_3",
    title: "Breaking Bad Habits",
    summary:
      "Practical strategies for identifying and disrupting negative habit patterns in your life, with real-world examples.",
    content:
      "Here's where things get practical. How do we actually break a bad habit? The first step is awareness. You need to become a detective of your own behavior.\n\nStart by keeping a habit journal for a week. Every time you engage in the habit you want to break, write down: What were you doing? What time was it? How were you feeling? Who were you with?\n\nPatterns will emerge. Maybe you always reach for junk food when you're stressed at work around 3 PM. Now you've identified the cue.\n\nThe key insight is this: you can't just eliminate a habit. You have to replace it with something else. The cue and reward stay the same, but you swap out the routine.",
    startTime: "18:46",
    endTime: "32:10",
  },
  {
    id: "ch_4",
    title: "Building New Habits That Stick",
    summary:
      "A framework for creating positive habits using the principles of habit stacking, environment design, and reward scheduling.",
    content:
      "Now for the fun part - building new habits. The principles we discussed for breaking habits work in reverse for building new ones.\n\nFirst, make the cue obvious. If you want to start reading more, put a book on your pillow every morning. If you want to exercise, lay out your workout clothes the night before. Reduce friction to the minimum.\n\nSecond, use habit stacking. Attach your new habit to an existing one. After I pour my morning coffee, I will meditate for two minutes. After I sit down at my desk, I will write down my three priorities for the day.\n\nThird, and this is crucial - start incredibly small. So small it feels almost laughable. Want to build an exercise habit? Start with one pushup. One. That's it. The goal isn't fitness yet; it's building the neural pathway.",
    startTime: "32:11",
    endTime: "45:00",
  },
]

// Mock artifacts data
const MOCK_ARTIFACTS = [
  { id: "transcript", name: "transcript.json", type: "json", available: true },
  { id: "outline", name: "outline.md", type: "markdown", available: true },
  { id: "latex", name: "book.tex", type: "latex", available: true },
  { id: "pdf", name: "book.pdf", type: "pdf", available: true },
]

// Mock timeline events
const MOCK_TIMELINE = [
  { id: "ev_1", event: "Project created", timestamp: "2024-01-15 10:30:00" },
  { id: "ev_2", event: "Queued for processing", timestamp: "2024-01-15 10:30:05" },
  { id: "ev_3", event: "Ingesting source", timestamp: "2024-01-15 10:31:00" },
  { id: "ev_4", event: "Transcription started", timestamp: "2024-01-15 10:35:00" },
  { id: "ev_5", event: "Transcription completed", timestamp: "2024-01-15 10:52:00" },
  { id: "ev_6", event: "Summarization started", timestamp: "2024-01-15 10:52:30" },
  { id: "ev_7", event: "Summarization completed", timestamp: "2024-01-15 11:15:00" },
  { id: "ev_8", event: "Generating LaTeX", timestamp: "2024-01-15 11:15:30" },
  { id: "ev_9", event: "Compiling PDF", timestamp: "2024-01-15 11:40:00" },
  { id: "ev_10", event: "Processing completed", timestamp: "2024-01-15 11:45:00" },
]

export default function ProjectPage({ params }: PageProps) {
  const resolvedParams = use(params)
  const projectId = resolvedParams.id

  const [selectedChapter, setSelectedChapter] = useState<(typeof MOCK_CHAPTERS)[0] | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  // Find project or use first completed one as fallback
  const project = MOCK_PROJECTS.find((p) => p.id === projectId) || MOCK_PROJECTS[0]
  const isCompleted = project.status === "completed"

  const handleChapterClick = (chapter: (typeof MOCK_CHAPTERS)[0]) => {
    setSelectedChapter(chapter)
    setDrawerOpen(true)
  }

  const getArtifactIcon = (type: string) => {
    switch (type) {
      case "json":
        return FileJson
      case "markdown":
      case "latex":
        return FileText
      case "pdf":
        return File
      default:
        return File
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight">{project.title}</h1>
            <StatusBadge status={project.status} />
          </div>
          <p className="mt-1 text-sm text-muted-foreground">Project ID: {project.id}</p>
        </div>
        <div className="flex gap-2">
          <Button disabled={!isCompleted}>
            <Download className="mr-2 h-4 w-4" />
            Download PDF
          </Button>
          <Button variant="outline">
            <RefreshCw className="mr-2 h-4 w-4" />
            Regenerate
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - Main Content */}
        <div className="space-y-6 lg:col-span-2">
          {/* Progress Pipeline */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Processing Pipeline</CardTitle>
            </CardHeader>
            <CardContent>
              <ProgressPipeline currentStep={project.currentStep} status={project.status} />
            </CardContent>
          </Card>

          {/* Tabs */}
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="w-full justify-start">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="chapters">Chapters</TabsTrigger>
              <TabsTrigger value="artifacts">Artifacts</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Project Settings</CardTitle>
                  <CardDescription>Configuration used for this conversion.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Source Type</p>
                      <p className="capitalize">{project.sourceType}</p>
                    </div>
                    {project.sourceUrl && (
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Source URL</p>
                        <a
                          href={project.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-primary hover:underline"
                        >
                          View source
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Book Type</p>
                      <p>Regular Summary</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Language</p>
                      <p>English (Auto-detected)</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Chapters</p>
                      <p>{MOCK_CHAPTERS.length} chapters</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Tone</p>
                      <p>Neutral</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Created</p>
                      <p>{new Date(project.createdAt).toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Last Updated</p>
                      <p>{new Date(project.updatedAt).toLocaleString()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Chapters Tab */}
            <TabsContent value="chapters" className="mt-4">
              <div className="space-y-3">
                {MOCK_CHAPTERS.map((chapter, index) => (
                  <Card
                    key={chapter.id}
                    className="cursor-pointer transition-colors hover:bg-accent/50"
                    onClick={() => handleChapterClick(chapter)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                          {index + 1}
                        </div>
                        <div className="min-w-0 flex-1">
                          <h4 className="font-medium leading-tight">{chapter.title}</h4>
                          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{chapter.summary}</p>
                          <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {chapter.startTime} - {chapter.endTime}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Artifacts Tab */}
            <TabsContent value="artifacts" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Generated Files</CardTitle>
                  <CardDescription>Download intermediate and final outputs.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {MOCK_ARTIFACTS.map((artifact) => {
                      const Icon = getArtifactIcon(artifact.type)
                      const isAvailable = isCompleted && artifact.available
                      return (
                        <div
                          key={artifact.id}
                          className="flex items-center justify-between rounded-lg border border-border p-3"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-muted">
                              <Icon className="h-4 w-4 text-muted-foreground" />
                            </div>
                            <div>
                              <p className="text-sm font-medium">{artifact.name}</p>
                              <p className="text-xs text-muted-foreground uppercase">{artifact.type}</p>
                            </div>
                          </div>
                          <Button variant="outline" size="sm" disabled={!isAvailable}>
                            <Download className="mr-1.5 h-3.5 w-3.5" />
                            Download
                          </Button>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Column - Sidebar */}
        <div className="space-y-6">
          {/* PDF Preview */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">PDF Preview</CardTitle>
            </CardHeader>
            <CardContent>
              {isCompleted ? (
                <div className="flex aspect-[3/4] items-center justify-center rounded-lg border border-border bg-muted">
                  <div className="text-center">
                    <File className="mx-auto mb-2 h-12 w-12 text-muted-foreground" />
                    <p className="text-sm font-medium">book.pdf</p>
                    <p className="text-xs text-muted-foreground">Preview available</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <Skeleton className="aspect-[3/4] w-full rounded-lg" />
                  <p className="text-center text-sm text-muted-foreground">PDF will appear when ready</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Job Timeline */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Job Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {MOCK_TIMELINE.slice(-5).map((event, index) => (
                  <div key={event.id} className="flex gap-3">
                    <div className="relative flex flex-col items-center">
                      <div className="h-2 w-2 rounded-full bg-primary" />
                      {index < 4 && <div className="mt-1 h-full w-px flex-1 bg-border" />}
                    </div>
                    <div className="flex-1 pb-3">
                      <p className="text-sm font-medium leading-tight">{event.event}</p>
                      <p className="text-xs text-muted-foreground">{event.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Chapter Drawer */}
      <ChapterDrawer chapter={selectedChapter} open={drawerOpen} onOpenChange={setDrawerOpen} />
    </div>
  )
}
