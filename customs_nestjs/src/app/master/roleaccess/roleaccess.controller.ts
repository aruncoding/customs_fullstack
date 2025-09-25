import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpStatus,
  Request
} from '@nestjs/common';
import { RoleaccessService } from './roleaccess.service';
import { CreateRoleaccessDto } from './dto/create-roleaccess.dto';
import { UpdateRoleaccessDto } from './dto/update-roleaccess.dto';
import { Auth } from 'src/app/common/decorator/auth.decorator';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
@Controller('roleaccess')
export class RoleaccessController {
  constructor(private readonly roleaccessService: RoleaccessService) { }

  @Post()
  create(@Body() createRoleaccessDto: CreateRoleaccessDto) {
    return this.roleaccessService.create(createRoleaccessDto);
  }

  @ApiOperation({ summary: 'Get All Role Access' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Role Access Fetched Successfully' })
  @Auth()
  @Get()
  getAllRoleAccess(@Request() req) {
    return this.roleaccessService.getAllRoleAccess(req.user);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.roleaccessService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateRoleaccessDto: UpdateRoleaccessDto,
  ) {
    return this.roleaccessService.update(+id, updateRoleaccessDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.roleaccessService.remove(+id);
  }
}
