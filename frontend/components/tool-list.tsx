"use client"

import type { Tool } from "@/app/page"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { Wrench, Sparkles } from "lucide-react"

type ToolListProps = {
  tools: Tool[]
  onToolSelect: (tool: Tool) => void
  selectedTool: Tool | null
}

export function ToolList({ tools, onToolSelect, selectedTool }: ToolListProps) {
  if (tools.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <Wrench className="mb-4 h-12 w-12 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">No tools available</p>
      </div>
    )
  }

  return (
    <ScrollArea className="h-[600px] pr-4">
      <div className="space-y-2">
        {tools.map((tool) => (
          <Button
            key={tool.id}
            variant={selectedTool?.id === tool.id ? "secondary" : "ghost"}
            className="h-auto w-full justify-start gap-3 p-3 text-left"
            onClick={() => onToolSelect(tool)}
          >
            <Sparkles className="h-4 w-4 shrink-0" />
            <div className="flex-1 space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-medium">{tool.name}</span>
                {tool.args.length > 0 && (
                  <Badge variant="outline" className="text-xs">
                    {tool.args.length} arg{tool.args.length !== 1 ? "s" : ""}
                  </Badge>
                )}
              </div>
              <p className="text-xs text-muted-foreground">{tool.description}</p>
            </div>
          </Button>
        ))}
      </div>
    </ScrollArea>
  )
}
