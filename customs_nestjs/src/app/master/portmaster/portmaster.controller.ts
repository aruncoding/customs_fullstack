/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpStatus,
} from '@nestjs/common';
import { PortmasterService } from './portmaster.service';
import { CreatePortmasterDto } from './dto/create-portmaster.dto';
import { UpdatePortmasterDto } from './dto/update-portmaster.dto';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Auth } from 'src/app/common/decorator/auth.decorator';
@Controller('portmaster')
export class PortmasterController {
  constructor(private readonly portmasterService: PortmasterService) {}

  @ApiOperation({ summary: 'Get All Port Master' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Port Master Fetched Successfully',
  })
  @Auth()
  @Get('list')
  getAllPort() {
    return this.portmasterService.getAllPort();
  }
}
