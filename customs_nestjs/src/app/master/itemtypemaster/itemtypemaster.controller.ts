import { Controller, Get, Post, Request, Patch, Param, Delete, HttpStatus } from '@nestjs/common';
import { ItemtypemasterService } from './itemtypemaster.service';
import { CreateItemtypemasterDto } from './dto/create-itemtypemaster.dto';
import { UpdateItemtypemasterDto } from './dto/update-itemtypemaster.dto';
import { Auth } from 'src/app/common/decorator/auth.decorator';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';

@Controller('itemtypemaster')
export class ItemtypemasterController {
  constructor(private readonly itemtypemasterService: ItemtypemasterService) {}

   @ApiOperation({ summary: 'Get All Reason Master' })
      @ApiResponse({
        status: HttpStatus.CREATED,
        description: 'Reason Master Fetched Successfully',
      })
      @Auth()
    @Get()
    getAllItemType(@Request() req) {
      return this.itemtypemasterService.getAllItemType(req.user);
    }
}
