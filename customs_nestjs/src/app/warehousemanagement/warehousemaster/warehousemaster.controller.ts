/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, Request, HttpStatus } from '@nestjs/common';
import { WarehousemasterService } from './warehousemaster.service';
import { CreateWarehousemasterDto } from './dto/create-warehousemaster.dto';
import { UpdateWarehousemasterDto } from './dto/update-warehousemaster.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import * as path from 'path';
import { diskStorage } from 'multer';
import { ApiBody, ApiConsumes, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Auth } from 'src/app/common/decorator/auth.decorator';

@Controller('warehousemaster')
export class WarehousemasterController {
  constructor(private readonly warehousemasterService: WarehousemasterService) { }

  @ApiOperation({ summary: 'Upload csv file for warehouse' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'CSV File Uploaded Successfully',
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      required: ['file'], // ✅ make it required
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    }
  })
  @Post('upload-csv')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const uniqueName = `${Date.now()}-${file.originalname}`;
          cb(null, uniqueName);
        },
      }),
      fileFilter: (req, file, cb) => {
        if (!file || !file.originalname) {
          return cb(new Error('No file provided or invalid field name. Expected field "file".'), false);
        }

        if (path.extname(file.originalname).toLowerCase() !== '.csv') {
          return cb(new Error('Only CSV files are allowed!'), false);
        }

        cb(null, true);
      },
      limits: {
        fileSize: 5 * 1024 * 1024, // ✅ Optional: 5 MB max size
      },
    }),
  )
  uploadCsv(@UploadedFile() file: Express.Multer.File) {
    console.log("ffff", file)
    return this.warehousemasterService.importFromCsv(file.path);
  }

  @ApiOperation({ summary: ' Get Warehouse Details' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Warehouse details fetched successfully',
  })
  @Auth()
  @Get('warehouse')
  getWarehouseDetails(@Request() req) {
    return this.warehousemasterService.getWarehouseDetails(req.user);
  }

  @ApiOperation({ summary: ' Get Warehouse Row Details' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Warehouse Row details fetched successfully',
  })
  @Auth()
  @Get('warehouse/rows/:id')
  getWarehouseRowDetails(@Request() req, @Param('id') id: string,) {
    return this.warehousemasterService.getWarehouseRowDetails(req.user, id);
  }

  @ApiOperation({ summary: ' Get Shelf Details' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Shelf details fetched successfully',
  })
  @Auth()
  @Get('warehouse/shelf/:id')
  getWarehouseShelfDetails(@Request() req, @Param('id') id: string,) {
    return this.warehousemasterService.getWarehouseShelfDetails(req.user, id);
  }

  @ApiOperation({ summary: ' Get Section Details' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Section details fetched successfully',
  })
  @Auth()
  @Get('warehouse/section/:id')
  getWarehouseSectionDetails(@Request() req, @Param('id') id: string,) {
    return this.warehousemasterService.getWarehouseSectionDetails(req.user, id);
  }

  @ApiOperation({ summary: 'Get Warehouse Listing Details' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Warehouse Listing Details fetched successfully',
  })
  @Auth()
  @Get('warehouse/listing/details')
  warehouseLisitngDetails(@Request() req) {
    return this.warehousemasterService.warehouseLisitngDetails(req.user);
  }

  @ApiOperation({ summary: 'Get Warehouse Items Details' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Warehouse Items Details fetched successfully',
  })
  @Auth()
  @Get('get/warehouse/item/details/:id')
  warehouseItemsDetails(@Request() req, @Param('id') id: string) {
    return this.warehousemasterService.warehouseItemsDetails(req.user, id);
  }



}
