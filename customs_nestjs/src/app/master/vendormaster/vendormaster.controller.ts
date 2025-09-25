import { Controller, Get, Post, Body, Patch, Param, Delete, HttpStatus } from '@nestjs/common';
import { VendormasterService } from './vendormaster.service';
import { CreateVendormasterDto } from './dto/create-vendormaster.dto';
import { UpdateVendormasterDto } from './dto/update-vendormaster.dto';
import { Auth } from 'src/app/common/decorator/auth.decorator';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';

@Controller('vendormaster')
export class VendormasterController {
  constructor(private readonly vendormasterService: VendormasterService) {}

  @ApiOperation({ summary: 'Get All Vendor Master' })
    @ApiResponse({
      status: HttpStatus.CREATED,
      description: 'Vendor Master Fetched Successfully',
    })
    @Auth()
    @Get('list')
    getAllVendor() {
      return this.vendormasterService.getAllVendor();
    }
}
