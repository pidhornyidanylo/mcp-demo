-- CreateEnum
CREATE TYPE "ToolName" AS ENUM ('openApp', 'createNote', 'searchFiles', 'openVSCodeProject', 'installVSCodeExtension', 'sendSlackMessage', 'listSlackChannels', 'changeSlackStatus', 'createNotionPage', 'searchNotionPages', 'listDockerContainers', 'restartDockerContainer', 'getFigmaFile', 'commentOnFigmaFrame');

-- CreateTable
CREATE TABLE "tool_invokes" (
    "id" TEXT NOT NULL,
    "tool_name" "ToolName" NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "tool_invokes_pkey" PRIMARY KEY ("id")
);
