export interface Tool {
  id: string;
  name: string;
  description: string;
  args: string[];
}

export interface InvokeResponse {
  result?: string | string[];
  error?: string;
}

export enum ToolNameEnum {
  OpenApp = 'openApp',
  CreateNote = 'createNote',
  SearchFiles = 'searchFiles',
  OpenVSCodeProject = 'openVSCodeProject',
  InstallVSCodeExtension = 'installVSCodeExtension',
  SendSlackMessage = 'sendSlackMessage',
  ListSlackChannels = 'listSlackChannels',
  ChangeSlackStatus = 'changeSlackStatus',
  CreateNotionPage = 'createNotionPage',
  SearchNotionPages = 'searchNotionPages',
  ListDockerContainers = 'listDockerContainers',
  RestartDockerContainer = 'restartDockerContainer',
  GetFigmaFile = 'getFigmaFile',
  CommentOnFigmaFrame = 'commentOnFigmaFrame',
}
