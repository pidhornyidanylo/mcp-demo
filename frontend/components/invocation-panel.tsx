"use client"

import { useEffect, useState } from "react"
import type { Tool, LogEntry } from "@/app/page"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, Play, AlertCircle, Info } from "lucide-react"

type InvocationPanelProps = {
  tool: Tool | null
  onInvoke: (log: Omit<LogEntry, "id" | "timestamp">) => void
}

export function InvocationPanel({ tool, onInvoke }: InvocationPanelProps) {
  const [parameters, setParameters] = useState("{}")
  const [isInvoking, setIsInvoking] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleInvoke = async () => {
    if (!tool) return

    setIsInvoking(true)
    setError(null)

    try {
      const parsedParams = JSON.parse(parameters)

      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"
      const response = await fetch(`${apiUrl}/mcp/invoke`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tool: tool.name,
          args: parsedParams,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || data.message || "Invocation failed")
      }

      onInvoke({
        tool: tool.name,
        status: "success",
        request: parsedParams,
        response: data,
      })
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Unknown error"
      setError(errorMessage)
      onInvoke({
        tool: tool?.name || "Unknown",
        status: "error",
        request: parameters,
        error: errorMessage,
      })
    } finally {
      setIsInvoking(false)
    }
  }

  useEffect(() => {
    setParameters('')
  }, [tool])

  if (!tool) {
    return (
      <Card>
        <CardContent className="flex min-h-[400px] items-center justify-center">
          <div className="text-center">
            <AlertCircle className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">Select a tool from the list to get started</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Play className="h-5 w-5" />
          {tool.name}
        </CardTitle>
        <CardDescription>{tool.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {tool.args.length > 0 && (
          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              <span className="font-medium">Expected arguments:</span> {tool.args.join(", ")}
            </AlertDescription>
          </Alert>
        )}

        <div className="space-y-2">
          <Label htmlFor="parameters">Arguments (JSON)</Label>
          <Textarea
            id="parameters"
            value={parameters}
            onChange={(e) => setParameters(e.target.value)}
            placeholder={
              tool.args.length > 0 ? `{"${tool.args[0]}": "value"${tool.args.length > 1 ? ", ..." : ""}}` : "{}"
            }
            className="font-mono text-sm"
            rows={8}
          />
          <p className="text-xs text-muted-foreground">
            Enter arguments as a JSON object matching the expected parameters
          </p>
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <Button onClick={handleInvoke} disabled={isInvoking} className="w-full" size="lg">
          {isInvoking ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Invoking...
            </>
          ) : (
            <>
              <Play className="mr-2 h-4 w-4" />
              Invoke Tool
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
