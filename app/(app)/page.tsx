import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BookOpen, Plus, Sparkles, Zap } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="mb-8 text-center">
        <div className="mb-4 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/20">
            <BookOpen className="h-8 w-8 text-primary" />
          </div>
        </div>
        <h1 className="mb-2 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
          Turn Podcasts into Books
        </h1>
        <p className="mx-auto max-w-md text-pretty text-muted-foreground">
          Transform your favorite podcasts and videos into professionally
          formatted books with AI-powered transcription and summarization.
        </p>
      </div>

      <div className="mb-12 flex flex-wrap justify-center gap-3">
        <Button size="lg" asChild>
          <Link href="/new">
            <Plus className="mr-2 h-4 w-4" />
            Create New Project
          </Link>
        </Button>
        <Button variant="outline" size="lg" asChild>
          <Link href="/books">View My Books</Link>
        </Button>
      </div>

      <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-3">
        <Card className="border-border/50 bg-card/50">
          <CardHeader className="pb-2">
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Zap className="h-5 w-5 text-primary" />
            </div>
            <CardTitle className="text-base">Fast Processing</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Convert hours of content into structured books in minutes with our
              optimized pipeline.
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50">
          <CardHeader className="pb-2">
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            <CardTitle className="text-base">AI-Powered</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Advanced AI models ensure accurate transcription and intelligent
              summarization.
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50">
          <CardHeader className="pb-2">
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <BookOpen className="h-5 w-5 text-primary" />
            </div>
            <CardTitle className="text-base">Pro Formatting</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Export as beautifully formatted PDFs with chapters, summaries, and
              timestamps.
            </CardDescription>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
