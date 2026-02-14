"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"
import { AlertCircle, BookOpen, Clock, FileText, LinkIcon, Rss, Upload, Video } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

type SourceType = "youtube" | "rss" | "upload" | "url"
type BookType = "high-fidelity" | "detailed-summary" | "regular-summary" | "short-summary"
type Language = "auto" | "en" | "fr" | "ar"
type Tone = "neutral" | "academic" | "casual" | "story-like"
type ChapterTarget = "6" | "8" | "10" | "12"

const sourceTypeOptions = [
  { value: "youtube", label: "YouTube", icon: Video },
  { value: "rss", label: "RSS Feed", icon: Rss },
  { value: "upload", label: "Upload File", icon: Upload },
  { value: "url", label: "Direct URL", icon: LinkIcon },
]

const bookTypeOptions = [
  { value: "high-fidelity", label: "High Fidelity Transcript" },
  { value: "detailed-summary", label: "Detailed Summary" },
  { value: "regular-summary", label: "Regular Summary" },
  { value: "short-summary", label: "Short Summary" },
]

const languageOptions = [
  { value: "auto", label: "Auto-detect" },
  { value: "en", label: "English" },
  { value: "fr", label: "French" },
  { value: "ar", label: "Arabic" },
]

const toneOptions = [
  { value: "neutral", label: "Neutral" },
  { value: "academic", label: "Academic" },
  { value: "casual", label: "Casual" },
  { value: "story-like", label: "Story-like" },
]

const chapterTargetOptions = [
  { value: "6", label: "6 chapters" },
  { value: "8", label: "8 chapters" },
  { value: "10", label: "10 chapters" },
  { value: "12", label: "12 chapters" },
]

export default function NewProjectPage() {
  const router = useRouter()

  // Source settings
  const [sourceType, setSourceType] = useState<SourceType>("youtube")
  const [sourceUrl, setSourceUrl] = useState("")
  const [fromMinute, setFromMinute] = useState(0)
  const [toMinute, setToMinute] = useState(60)
  const [language, setLanguage] = useState<Language>("auto")

  // Book output settings
  const [bookType, setBookType] = useState<BookType>("regular-summary")
  const [temperature, setTemperature] = useState([0.5])
  const [chapterTarget, setChapterTarget] = useState<ChapterTarget>("8")
  const [tone, setTone] = useState<Tone>("neutral")
  const [includeTimestamps, setIncludeTimestamps] = useState(true)
  const [speakerLabels, setSpeakerLabels] = useState(true)

  // Budget settings
  const [maxMinutes, setMaxMinutes] = useState(20)
  const [maxTokens, setMaxTokens] = useState("")

  const [isDragging, setIsDragging] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In real app, would submit to API and get back project ID
    router.push("/project/p_123")
  }

  const handleSaveDraft = () => {
    // In real app, would save draft to API
    router.push("/books")
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    // In real app, would handle file upload
  }

  return (
    <div className="flex flex-col gap-6 lg:flex-row">
      {/* Main Form */}
      <div className="flex-1">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight">Create New Project</h1>
          <p className="text-muted-foreground">Transform your podcast or video into a professionally formatted book.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Section A: Source */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <FileText className="h-5 w-5 text-primary" />
                Source
              </CardTitle>
              <CardDescription>Specify the audio or video content you want to convert.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="source-type">Source Type</Label>
                <Select value={sourceType} onValueChange={(value: SourceType) => setSourceType(value)}>
                  <SelectTrigger id="source-type">
                    <SelectValue placeholder="Select source type" />
                  </SelectTrigger>
                  <SelectContent>
                    {sourceTypeOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        <div className="flex items-center gap-2">
                          <option.icon className="h-4 w-4" />
                          {option.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {sourceType !== "upload" && (
                <div className="space-y-2">
                  <Label htmlFor="source-url">Source URL</Label>
                  <Input
                    id="source-url"
                    type="url"
                    placeholder={
                      sourceType === "youtube"
                        ? "https://youtube.com/watch?v=..."
                        : sourceType === "rss"
                          ? "https://feeds.example.com/podcast"
                          : "https://example.com/audio.mp3"
                    }
                    value={sourceUrl}
                    onChange={(e) => setSourceUrl(e.target.value)}
                  />
                </div>
              )}

              {sourceType === "upload" && (
                <div
                  className={cn(
                    "flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 transition-colors",
                    isDragging ? "border-primary bg-primary/5" : "border-border",
                  )}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  <Upload className="mb-2 h-10 w-10 text-muted-foreground" />
                  <p className="mb-1 text-sm font-medium">Drop your file here</p>
                  <p className="mb-3 text-xs text-muted-foreground">MP3, MP4, WAV, or M4A up to 500MB</p>
                  <Button type="button" variant="outline" size="sm">
                    Browse files
                  </Button>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="from-minute">From Minute</Label>
                  <Input
                    id="from-minute"
                    type="number"
                    min={0}
                    value={fromMinute}
                    onChange={(e) => setFromMinute(Number(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="to-minute">To Minute</Label>
                  <Input
                    id="to-minute"
                    type="number"
                    min={0}
                    value={toMinute}
                    onChange={(e) => setToMinute(Number(e.target.value))}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="language">Language</Label>
                <Select value={language} onValueChange={(value: Language) => setLanguage(value)}>
                  <SelectTrigger id="language">
                    <SelectValue placeholder="Select language" />
                  </SelectTrigger>
                  <SelectContent>
                    {languageOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Section B: Book Output */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <BookOpen className="h-5 w-5 text-primary" />
                Book Output
              </CardTitle>
              <CardDescription>Configure how your book should be generated.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="book-type">Book Type</Label>
                <Select value={bookType} onValueChange={(value: BookType) => setBookType(value)}>
                  <SelectTrigger id="book-type">
                    <SelectValue placeholder="Select book type" />
                  </SelectTrigger>
                  <SelectContent>
                    {bookTypeOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="temperature">Temperature</Label>
                  <span className="text-sm text-muted-foreground">{temperature[0].toFixed(1)}</span>
                </div>
                <Slider
                  id="temperature"
                  min={0}
                  max={1}
                  step={0.1}
                  value={temperature}
                  onValueChange={setTemperature}
                  className="w-full"
                />
                <p className="text-xs text-muted-foreground">
                  Lower values produce more focused output, higher values are more creative.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="chapter-target">Chapter Target</Label>
                  <Select value={chapterTarget} onValueChange={(value: ChapterTarget) => setChapterTarget(value)}>
                    <SelectTrigger id="chapter-target">
                      <SelectValue placeholder="Select chapters" />
                    </SelectTrigger>
                    <SelectContent>
                      {chapterTargetOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tone">Tone</Label>
                  <Select value={tone} onValueChange={(value: Tone) => setTone(value)}>
                    <SelectTrigger id="tone">
                      <SelectValue placeholder="Select tone" />
                    </SelectTrigger>
                    <SelectContent>
                      {toneOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="timestamps">Include Timestamps</Label>
                  <p className="text-xs text-muted-foreground">Add time references to chapters</p>
                </div>
                <Switch id="timestamps" checked={includeTimestamps} onCheckedChange={setIncludeTimestamps} />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="speaker-labels">Speaker Labels</Label>
                  <p className="text-xs text-muted-foreground">Identify different speakers</p>
                </div>
                <Switch id="speaker-labels" checked={speakerLabels} onCheckedChange={setSpeakerLabels} />
              </div>
            </CardContent>
          </Card>

          {/* Section C: Budget & Limits */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Clock className="h-5 w-5 text-primary" />
                Budget & Limits
              </CardTitle>
              <CardDescription>Set processing limits for your project.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="max-minutes">Max Minutes</Label>
                  <Input
                    id="max-minutes"
                    type="number"
                    min={1}
                    value={maxMinutes}
                    onChange={(e) => setMaxMinutes(Number(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="max-tokens">Max Tokens (optional)</Label>
                  <Input
                    id="max-tokens"
                    type="number"
                    placeholder="Leave empty for auto"
                    value={maxTokens}
                    onChange={(e) => setMaxTokens(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-lg border border-info/50 bg-info/10 p-3">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-info" />
                <div className="text-sm">
                  <p className="font-medium text-info">Processing Costs</p>
                  <p className="text-muted-foreground">
                    Higher fidelity outputs require more processing time and tokens. A detailed summary typically uses
                    2-3x the tokens of a short summary.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section D: Actions */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" size="lg" className="flex-1">
              Create project
            </Button>
            <Button type="button" variant="outline" size="lg" onClick={handleSaveDraft}>
              Save draft
            </Button>
          </div>
        </form>
      </div>

      {/* Right Side Preview Panel */}
      <div className="lg:w-80">
        <div className="sticky top-20">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Settings Preview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Source</span>
                <span className="font-medium capitalize">{sourceType}</span>
              </div>
              <Separator />
              <div className="flex justify-between">
                <span className="text-muted-foreground">Time Range</span>
                <span className="font-medium">
                  {fromMinute}m - {toMinute}m
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Language</span>
                <span className="font-medium">{languageOptions.find((l) => l.value === language)?.label}</span>
              </div>
              <Separator />
              <div className="flex justify-between">
                <span className="text-muted-foreground">Book Type</span>
                <span className="font-medium">{bookTypeOptions.find((b) => b.value === bookType)?.label}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Temperature</span>
                <span className="font-medium">{temperature[0].toFixed(1)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Chapters</span>
                <span className="font-medium">{chapterTarget}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tone</span>
                <span className="font-medium capitalize">{tone}</span>
              </div>
              <Separator />
              <div className="flex justify-between">
                <span className="text-muted-foreground">Timestamps</span>
                <span className="font-medium">{includeTimestamps ? "Yes" : "No"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Speaker Labels</span>
                <span className="font-medium">{speakerLabels ? "Yes" : "No"}</span>
              </div>
              <Separator />
              <div className="flex justify-between">
                <span className="text-muted-foreground">Max Minutes</span>
                <span className="font-medium">{maxMinutes}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
