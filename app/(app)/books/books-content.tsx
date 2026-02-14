"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ProjectCard } from "@/components/project-card"
import { MOCK_PROJECTS, type ProjectStatus } from "@/lib/constants"
import { BookOpen, Plus, Search } from "lucide-react"
import Link from "next/link"
import { useMemo, useState } from "react"

type FilterStatus = "all" | ProjectStatus
type SortOption = "newest" | "oldest" | "title"

export function BooksContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("all")
  const [sortBy, setSortBy] = useState<SortOption>("newest")

  const filteredAndSortedProjects = useMemo(() => {
    let projects = [...MOCK_PROJECTS]

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      projects = projects.filter(
        (p) => p.title.toLowerCase().includes(query) || p.sourceUrl?.toLowerCase().includes(query),
      )
    }

    // Filter by status
    if (filterStatus !== "all") {
      projects = projects.filter((p) => p.status === filterStatus)
    }

    // Sort
    projects.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        case "oldest":
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        case "title":
          return a.title.localeCompare(b.title)
        default:
          return 0
      }
    })

    return projects
  }, [searchQuery, filterStatus, sortBy])

  const isEmpty = filteredAndSortedProjects.length === 0
  const hasNoProjects = MOCK_PROJECTS.length === 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">My Books</h1>
          <p className="text-muted-foreground">Manage and view your podcast-to-book conversions.</p>
        </div>
        <Button asChild>
          <Link href="/new">
            <Plus className="mr-2 h-4 w-4" />
            New Project
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by title or source..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={filterStatus} onValueChange={(value: FilterStatus) => setFilterStatus(value)}>
          <SelectTrigger className="w-full sm:w-[160px]">
            <SelectValue placeholder="Filter status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="queued">Queued</SelectItem>
            <SelectItem value="processing">Processing</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="failed">Failed</SelectItem>
          </SelectContent>
        </Select>
        <Select value={sortBy} onValueChange={(value: SortOption) => setSortBy(value)}>
          <SelectTrigger className="w-full sm:w-[140px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest</SelectItem>
            <SelectItem value="oldest">Oldest</SelectItem>
            <SelectItem value="title">Title</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Empty State */}
      {isEmpty && (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-16">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            <BookOpen className="h-8 w-8 text-muted-foreground" />
          </div>
          {hasNoProjects ? (
            <>
              <h3 className="mb-1 text-lg font-semibold">No projects yet</h3>
              <p className="mb-4 text-center text-sm text-muted-foreground">
                Create your first project to start converting podcasts into books.
              </p>
              <Button asChild>
                <Link href="/new">
                  <Plus className="mr-2 h-4 w-4" />
                  Create your first project
                </Link>
              </Button>
            </>
          ) : (
            <>
              <h3 className="mb-1 text-lg font-semibold">No matching projects</h3>
              <p className="text-center text-sm text-muted-foreground">Try adjusting your search or filter criteria.</p>
            </>
          )}
        </div>
      )}

      {/* Project Grid */}
      {!isEmpty && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredAndSortedProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  )
}
