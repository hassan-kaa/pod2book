"use client"

import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Clock, X } from "lucide-react"

interface Chapter {
  id: string
  title: string
  summary: string
  content: string
  startTime: string
  endTime: string
}

interface ChapterDrawerProps {
  chapter: Chapter | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ChapterDrawer({ chapter, open, onOpenChange }: ChapterDrawerProps) {
  if (!chapter) return null

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="max-h-[85vh]">
        <DrawerHeader className="border-b border-border">
          <div className="flex items-start justify-between">
            <div>
              <DrawerTitle className="text-left">{chapter.title}</DrawerTitle>
              <DrawerDescription className="mt-1 flex items-center gap-1.5 text-left">
                <Clock className="h-3.5 w-3.5" />
                {chapter.startTime} - {chapter.endTime}
              </DrawerDescription>
            </div>
            <DrawerClose asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <X className="h-4 w-4" />
                <span className="sr-only">Close</span>
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        <ScrollArea className="flex-1 px-4">
          <div className="py-4">
            <h4 className="mb-2 text-sm font-medium text-muted-foreground">Summary</h4>
            <p className="mb-6 text-sm leading-relaxed">{chapter.summary}</p>
            <h4 className="mb-2 text-sm font-medium text-muted-foreground">Full Content</h4>
            <div className="prose prose-sm prose-invert max-w-none">
              <p className="whitespace-pre-wrap text-sm leading-relaxed">{chapter.content}</p>
            </div>
          </div>
        </ScrollArea>
        <DrawerFooter className="border-t border-border">
          <DrawerClose asChild>
            <Button variant="outline">Close</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
