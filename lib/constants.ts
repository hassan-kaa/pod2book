export const isAuthed = true // Toggle this to simulate auth state

export type ProjectStatus = "draft" | "queued" | "processing" | "completed" | "failed"

export type PipelineStep = "ingest" | "transcribe" | "summarize" | "generate-latex" | "compile-pdf"

export const PIPELINE_STEPS: { id: PipelineStep; label: string }[] = [
  { id: "ingest", label: "Ingest" },
  { id: "transcribe", label: "Transcribe" },
  { id: "summarize", label: "Summarize" },
  { id: "generate-latex", label: "Generate LaTeX" },
  { id: "compile-pdf", label: "Compile PDF" },
]

export interface Project {
  id: string
  title: string
  sourceType: "youtube" | "rss" | "upload" | "url"
  sourceUrl?: string
  status: ProjectStatus
  currentStep?: PipelineStep
  progress?: number
  createdAt: string
  updatedAt: string
}

export const MOCK_PROJECTS: Project[] = [
  {
    id: "p_001",
    title: "The Tim Ferriss Show - Ep. 652",
    sourceType: "youtube",
    sourceUrl: "https://youtube.com/watch?v=abc123",
    status: "completed",
    createdAt: "2024-01-15T10:30:00Z",
    updatedAt: "2024-01-15T11:45:00Z",
  },
  {
    id: "p_002",
    title: "Lex Fridman Podcast #400",
    sourceType: "youtube",
    sourceUrl: "https://youtube.com/watch?v=def456",
    status: "processing",
    currentStep: "summarize",
    progress: 60,
    createdAt: "2024-01-14T09:00:00Z",
    updatedAt: "2024-01-14T09:30:00Z",
  },
  {
    id: "p_003",
    title: "Huberman Lab - Sleep Optimization",
    sourceType: "rss",
    sourceUrl: "https://feeds.example.com/huberman",
    status: "queued",
    createdAt: "2024-01-13T14:20:00Z",
    updatedAt: "2024-01-13T14:20:00Z",
  },
  {
    id: "p_004",
    title: "My Uploaded Podcast Episode",
    sourceType: "upload",
    status: "draft",
    createdAt: "2024-01-12T16:45:00Z",
    updatedAt: "2024-01-12T16:45:00Z",
  },
  {
    id: "p_005",
    title: "Naval Ravikant Interview",
    sourceType: "url",
    sourceUrl: "https://example.com/podcast/naval",
    status: "failed",
    currentStep: "transcribe",
    createdAt: "2024-01-11T08:00:00Z",
    updatedAt: "2024-01-11T08:15:00Z",
  },
  {
    id: "p_006",
    title: "AI Research Discussion Panel",
    sourceType: "youtube",
    sourceUrl: "https://youtube.com/watch?v=ghi789",
    status: "processing",
    currentStep: "generate-latex",
    progress: 85,
    createdAt: "2024-01-10T12:00:00Z",
    updatedAt: "2024-01-10T13:30:00Z",
  },
]
