# About
Quick frontend to test your MCP (Model Context Protocol) tools. Built with Next.js because why not.

## Features

- Lists all your MCP tools in a sidebar
- Lets you invoke them with JSON args
- Shows you the response (or error if you messed up)
- Keeps a log of everything you tried

## Setup

Inside frontend folder -> npm i

# set your backend URL
cp .env.local.example .env.local

# run
npm run dev

App on http://localhost:3000

## Backend API

Your backend needs these two endpoints:

**GET /mcp/tools**
Returns a list of available tools:
[
  {
    "id": "tool_openApp",
    "name": "openApp",
    "description": "Opens a macOS/iOS application by name",
    "args": ["appName"]
  }
]

**POST /mcp/invoke**
Invokes a tool:
{
  "tool": "openApp",
  "args": { "appName": "Safari" }
}

Returns whatever your tool returns. Could be a string, object, array, whatever.

## Structure

app/
  page.tsx              # main dashboard
  layout.tsx            # root layout
  globals.css           # styles

components/
  tool-list.tsx         # sidebar with all tools
  invocation-panel.tsx  # form to invoke tools
  activity-log.tsx      # history of invocations

## Stack

- Next.js 16 (App Router)
- TypeScript
- SWR for data fetching
- shadcn/ui components
- Tailwind CSS v4
