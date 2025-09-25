import { Controller, Get, Post, Body, Patch, Param, Delete, HttpStatus,Request } from '@nestjs/common';
import { ReasonmasterService } from './reasonmaster.service';
import { CreateReasonmasterDto } from './dto/create-reasonmaster.dto';
import { UpdateReasonmasterDto } from './dto/update-reasonmaster.dto';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Auth } from 'src/app/common/decorator/auth.decorator';
@Controller('reasonmaster')
export class ReasonmasterController {
  constructor(private readonly reasonmasterService: ReasonmasterService) {}

  @ApiOperation({ summary: 'Get All Reason Master' })
    @ApiResponse({
      status: HttpStatus.CREATED,
      description: 'Reason Master Fetched Successfully',
    })
    @Auth()
  @Get()
  getAllReason(@Request() req) {
    return this.reasonmasterService.getAllReason(req.user);
  }

}
