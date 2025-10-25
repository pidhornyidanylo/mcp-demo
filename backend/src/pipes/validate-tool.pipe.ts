/* eslint-disable @typescript-eslint/no-unsafe-return */
import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';
import { ToolNameEnum } from 'src/modules/mcp-module/mcp.types';

@Injectable()
export class ValidateToolPipe implements PipeTransform {
  transform(value: any) {
    if (!value || typeof value !== 'object') {
      throw new BadRequestException('Body must be an object');
    }

    const { tool } = value;
    if (!tool) {
      throw new BadRequestException('Tool is required');
    }

    const allowedTools = Object.values(ToolNameEnum);
    if (!allowedTools.includes(tool)) {
      throw new BadRequestException(
        `Invalid tool. Allowed tools: ${allowedTools.join(', ')}`,
      );
    }

    return value;
  }
}
