export function executeTool(toolName: string, args: Record<string, any>): any {
  switch (toolName) {
    case "openApp":
      if (!args.appName) throw new Error("'appName' argument is required");
      return `✅ Application "${args.appName}" opened successfully!`;

    case "createNote":
      if (!args.title || !args.content)
        throw new Error("'title' and 'content' are required");
      return `📝 Note "${args.title}" created with content: "${args.content}"`;

    case "searchFiles":
      if (!args.keyword) throw new Error("'keyword' argument is required");
      const files = ["Resume.pdf", "Photo.png", "Presentation.key"];
      const matched = files.filter((f) =>
        f.toLowerCase().includes(args.keyword.toLowerCase())
      );
      return matched.length ? matched : `No files found for "${args.keyword}"`;

    // VS Code tools
    case "openVSCodeProject":
      if (!args.projectPath)
        throw new Error("'projectPath' argument is required");
      return `🧑‍💻 VS Code opened at project: ${args.projectPath}`;

    case "installVSCodeExtension":
      if (!args.extensionName)
        throw new Error("'extensionName' argument is required");
      return `⚙️ VS Code extension "${args.extensionName}" installed successfully`;

    // Slack tools
    case "sendSlackMessage":
      if (!args.channel || !args.message)
        throw new Error("'channel' and 'message' are required");
      return `💬 Message sent to #${args.channel}: "${args.message}"`;

    case "listSlackChannels":
      return ["project X", "random", "project Y", "sales"];

    case "changeSlackStatus":
      if (!args.status)
        throw new Error("'status' is required");
      return `👍 Status updated to "${args.status}"`;

    // Notion tools
    case "createNotionPage":
      if (!args.title || !args.content)
        throw new Error("'title' and 'content' are required");
      return `📒 Notion page "${args.title}" created!`;

    case "searchNotionPages":
      if (!args.keyword) throw new Error("'keyword' argument is required");
      const pages = ["Project Plan", "Design Doc", "Meeting Notes"];
      const foundPages = pages.filter((p) =>
        p.toLowerCase().includes(args.keyword.toLowerCase())
      );
      return foundPages.length
        ? foundPages
        : `No Notion pages found for "${args.keyword}"`;

    // Docker tools
    case "listDockerContainers":
      return ["web-container", "db-container", "redis-container"];

    case "restartDockerContainer":
      if (!args.containerName)
        throw new Error("'containerName' argument is required");
      return `🐳 Docker container "${args.containerName}" restarted successfully!`;

    // Figma tools
    case "getFigmaFile":
      if (!args.fileId) throw new Error("'fileId' argument is required");
      return {
        id: args.fileId,
        name: "Landing Page Design",
        frames: 12,
        updated: "2025-10-22"
      };

    case "commentOnFigmaFrame":
      if (!args.fileId || !args.frameId || !args.comment)
        throw new Error("'fileId', 'frameId', and 'comment' are required");
      return `💬 Comment added to Figma frame ${args.frameId}: "${args.comment}"`;

    default:
      throw new Error(`Tool "${toolName}" not found`);
  }
}