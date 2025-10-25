import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios, { AxiosResponse, AxiosError } from 'axios';
import { InvokeResponse, Tool, ToolNameEnum } from './mcp.types';
import { PrismaService } from 'nestjs-prisma';

@Injectable()
export class McpService {
  private readonly mcpUrl: string;

  constructor(
    private readonly configService: ConfigService,
    private readonly prisma: PrismaService,
  ) {
    this.mcpUrl =
      this.configService.get<string>('MCP_URL') || 'http://localhost:4001';
  }

  public async getTools(): Promise<Tool[]> {
    const response: AxiosResponse<Tool[]> = await axios.get(
      `${this.mcpUrl}/tools`,
    );
    return response.data;
  }

  public async invokeTool(
    tool: string,
    args: Record<string, unknown>,
  ): Promise<InvokeResponse> {
    try {
      const response: AxiosResponse<InvokeResponse> = await axios.post(
        `${this.mcpUrl}/invoke`,
        { tool, args },
      );
      await this.prisma.toolInvokes.create({
        data: {
          toolName: tool as ToolNameEnum,
        },
      });
      return response.data;
    } catch (err) {
      const error = err as AxiosError<{ error?: string }>;

      const errorMessage =
        error.response?.data?.error || error.message || 'Unknown error';

      return { error: errorMessage };
    }
  }
}
