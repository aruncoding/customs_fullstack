import { Controller, Get, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiResponse, ApiOperation } from '@nestjs/swagger';
import { RolemasterService } from './rolemaster.service';

@ApiTags('Role-Master')
@Controller('rolemaster')
export class RolemasterController {
  constructor(private readonly roleMasterService: RolemasterService) {}

  @ApiOperation({ summary: 'Get All Role Master' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Role Master Fetched Successfully',
  })
  @Get('list')
  get_role_list() {
    return this.roleMasterService.get_role_list();
  }
}
