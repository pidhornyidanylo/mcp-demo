import { Tool } from "./server.types";

export const tools: Tool[] = [
  {
    id: "tool_openApp",
    name: "openApp",
    description: "Opens a macOS/iOS application by name",
    args: ["appName"],
  },
  {
    id: "tool_createNote",
    name: "createNote",
    description: "Creates a new note in Notes app",
    args: ["title", "content"],
  },
  {
    id: "tool_searchFiles",
    name: "searchFiles",
    description: "Searches files on the desktop by keyword",
    args: ["keyword"],
  },
  // VS Code
  {
    id: "tool_openVSCodeProject",
    name: "openVSCodeProject",
    description: "Opens a specific project in VS Code",
    args: ["projectName"],
  },
  {
    id: "tool_installVSCodeExtension",
    name: "installVSCodeExtension",
    description: "Installs a VS Code extension by name or ID",
    args: ["extensionName"],
  },
  // Slack
  {
    id: "tool_sendSlackMessage",
    name: "sendSlackMessage",
    description: "Sends a message to a specific Slack channel",
    args: ["channel", "message"],
  },
  {
    id: "tool_listSlackChannels",
    name: "listSlackChannels",
    description: "Lists all available Slack channels",
    args: [],
  },
  {
    id: "tool_changeSlackStatus",
    name: "changeSlackStatus",
    description: "Updates your Slack status",
    args: ["status"],
  },
  // Notion
  {
    id: "tool_createNotionPage",
    name: "createNotionPage",
    description: "Creates a new page in Notion workspace",
    args: ["title", "content"],
  },
  {
    id: "tool_searchNotionPages",
    name: "searchNotionPages",
    description: "Searches for pages in Notion by keyword",
    args: ["keyword"],
  },
  // Docker
  {
    id: "tool_listDockerContainers",
    name: "listDockerContainers",
    description: "Lists all running Docker containers",
    args: [],
  },
  {
    id: "tool_restartDockerContainer",
    name: "restartDockerContainer",
    description: "Restarts a Docker container by name or ID",
    args: ["containerName"],
  },
  // Figma
  {
    id: "tool_getFigmaFile",
    name: "getFigmaFile",
    description: "Retrieves details about a Figma file by ID",
    args: ["fileId"],
  },
  {
    id: "tool_commentOnFigmaFrame",
    name: "commentOnFigmaFrame",
    description: "Adds a comment to a Figma frame",
    args: ["fileId", "frameId", "comment"],
  },
];
