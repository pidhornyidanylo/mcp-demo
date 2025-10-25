"use client"

import type { LogEntry } from "@/app/page"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Trash2, ChevronDown, CheckCircle2, XCircle, Clock } from "lucide-react"
import { useState } from "react"

type ActivityLogProps = {
  logs: LogEntry[]
  onClear: () => void
}

export function ActivityLog({ logs, onClear }: ActivityLogProps) {
  const [expandedLogs, setExpandedLogs] = useState<Set<string>>(new Set())

  const toggleLog = (logId: string) => {
    setExpandedLogs((prev) => {
      const next = new Set(prev)
      if (next.has(logId)) {
        next.delete(logId)
      } else {
        next.add(logId)
      }
      return next
    })
  }

  if (logs.length === 0) {
    return (
      <Card>
        <CardContent className="flex min-h-[400px] items-center justify-center">
          <div className="text-center">
            <Clock className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">No activity yet. Invoke a tool to see logs here.</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Activity Log</CardTitle>
            <CardDescription>{logs.length} invocation(s)</CardDescription>
          </div>
          <Button variant="outline" size="sm" onClick={onClear}>
            <Trash2 className="mr-2 h-4 w-4" />
            Clear
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[500px] pr-4">
          <div className="space-y-2">
            {logs.map((log) => (
              <Collapsible key={log.id} open={expandedLogs.has(log.id)} onOpenChange={() => toggleLog(log.id)}>
                <div className="rounded-lg border bg-card p-3">
                  <CollapsibleTrigger asChild>
                    <Button variant="ghost" className="w-full justify-start gap-2 p-0 hover:bg-transparent">
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${expandedLogs.has(log.id) ? "" : "-rotate-90"}`}
                      />
                      {log.status === "success" ? (
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                      ) : (
                        <XCircle className="h-4 w-4 text-destructive" />
                      )}
                      <div className="flex flex-1 items-center justify-between text-left">
                        <div className="space-y-1">
                          <p className="text-sm font-medium">{log.tool}</p>
                          <p className="text-xs text-muted-foreground">{log.timestamp.toLocaleTimeString()}</p>
                        </div>
                        <Badge variant={log.status === "success" ? "default" : "destructive"}>{log.status}</Badge>
                      </div>
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="mt-3 space-y-3 border-t pt-3">
                    {log.request && (
                      <div>
                        <p className="mb-1 text-xs font-medium text-muted-foreground">Request</p>
                        <pre className="rounded bg-muted p-2 text-xs">{JSON.stringify(log.request, null, 2)}</pre>
                      </div>
                    )}
                    {log.response && (
                      <div>
                        <p className="mb-1 text-xs font-medium text-muted-foreground">Response</p>
                        <pre className="rounded bg-muted p-2 text-xs">{JSON.stringify(log.response, null, 2)}</pre>
                      </div>
                    )}
                    {log.error && (
                      <div>
                        <p className="mb-1 text-xs font-medium text-destructive">Error</p>
                        <pre className="rounded bg-destructive/10 p-2 text-xs text-destructive">{log.error}</pre>
                      </div>
                    )}
                  </CollapsibleContent>
                </div>
              </Collapsible>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
