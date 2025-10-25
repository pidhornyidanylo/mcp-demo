import { Controller, Get, Post, Body, UsePipes } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBody, ApiResponse } from '@nestjs/swagger';
import { McpService } from './mcp.service';
import { ValidateToolPipe } from 'src/pipes/validate-tool.pipe';
import { InvokeToolDto } from './dto/invoke-tool.dto';

@ApiTags('MCP')
@Controller('mcp')
export class McpController {
  constructor(private readonly mcpService: McpService) {}

  @Get('tools')
  @ApiOperation({ summary: 'Get all available tools' })
  @ApiResponse({
    status: 200,
    description: 'List of tools returned successfully.',
  })
  async getTools() {
    return this.mcpService.getTools();
  }

  @Post('invoke')
  @UsePipes(ValidateToolPipe)
  @ApiOperation({ summary: 'Invoke a tool with given arguments' })
  @ApiBody({ type: InvokeToolDto })
  @ApiResponse({ status: 200, description: 'Tool invoked successfully.' })
  @ApiResponse({ status: 400, description: 'Invalid tool or arguments.' })
  async invokeTool(@Body() body: InvokeToolDto) {
    return this.mcpService.invokeTool(body.tool, body.args);
  }
}
