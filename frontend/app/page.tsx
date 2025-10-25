"use client"

import { useState } from "react"
import useSWR from "swr"
import { ToolList } from "@/components/tool-list"
import { InvocationPanel } from "@/components/invocation-panel"
import { ActivityLog } from "@/components/activity-log"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export type Tool = {
  id: string
  name: string
  description: string
  args: string[]
}

export type LogEntry = {
  id: string
  timestamp: Date
  tool: string
  status: "success" | "error"
  request?: any
  response?: any
  error?: string
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function Home() {
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null)
  const [logs, setLogs] = useState<LogEntry[]>([])

  const apiUrl = process.env['NEXT_PUBLIC_API_URL'] ?? 'http://localhost:8080'
  const { data: tools, error, isLoading } = useSWR<Tool[]>(`${apiUrl}/mcp/tools`, fetcher, { refreshInterval: 5000 })

  const addLog = (log: Omit<LogEntry, "id" | "timestamp">) => {
    const newLog: LogEntry = {
      ...log,
      id: Math.random().toString(36).substring(7),
      timestamp: new Date(),
    }
    setLogs((prev) => [newLog, ...prev])
  }

  return (
    <main className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="space-y-2">
          <h1 className="text-balance text-4xl font-bold tracking-tight">MCP Integration Explorer</h1>
          <p className="text-pretty text-lg text-muted-foreground">
            Test and interact with Model Context Protocol tools
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Available Tools</CardTitle>
                <CardDescription>
                  {isLoading ? "Loading..." : `${tools?.length || 0} tool(s) available`}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {error && (
                  <div className="rounded-lg bg-destructive/10 p-4 text-sm text-destructive">
                    Failed to load tools. Make sure your backend is running.
                  </div>
                )}
                {tools && <ToolList tools={tools} onToolSelect={setSelectedTool} selectedTool={selectedTool} />}
              </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-2">
            <Tabs defaultValue="invoke" className="space-y-4">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="invoke">Invoke Tool</TabsTrigger>
                <TabsTrigger value="logs">
                  Activity Log
                  {logs.length > 0 && (
                    <span className="ml-2 rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
                      {logs.length}
                    </span>
                  )}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="invoke" className="space-y-4">
                <InvocationPanel tool={selectedTool} onInvoke={addLog} />
              </TabsContent>

              <TabsContent value="logs" className="space-y-4">
                <ActivityLog logs={logs} onClear={() => setLogs([])} />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </main>
  )
}
