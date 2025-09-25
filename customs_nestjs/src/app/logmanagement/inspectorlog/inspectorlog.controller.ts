/* eslint-disable @typescript-eslint/no-unsafe-return */





import { Controller, Get, Post, Body, Patch, Param, Delete, HttpStatus, UseInterceptors, Request, UploadedFiles, Put, ValidationPipe } from '@nestjs/common';
import { InspectorlogService } from './inspectorlog.service';
import { CreateInspectorlogDto } from './dto/create-inspectorlog.dto';
import { UpdateInspectorlogDto } from './dto/update-inspectorlog.dto';
import { multerOptions } from 'src/app/common/middleware/upload-middleware';
import { AnyFilesInterceptor, FileFieldsInterceptor, FileInterceptor } from '@nestjs/platform-express';
import { Auth } from 'src/app/common/decorator/auth.decorator';
import { ApiBody, ApiConsumes, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { UpdateStatusDto } from './dto/update-status.dto';
import { Type } from 'class-transformer';
import { IsNumber } from 'class-validator';

class AddImageDto {
  @Type(() => Number) // ensures it's parsed as number
  @IsNumber()
  itemIndex: number;
}
@Controller('inspectorlog')
export class InspectorlogController {
  constructor(private readonly inspectorlogService: InspectorlogService) { }

  @ApiOperation({ summary: 'Create Log' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Log Created Successfully',
  })
  @ApiConsumes('multipart/form-data')
  @Auth()
  @Post()
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'attachment', maxCount: 1 }, // newlogs
      ],
      multerOptions,
    ),
  )
  createInspectorlog(
    @Body() createInspectorlogDto: CreateInspectorlogDto,
    @UploadedFiles() files: { attachment?: Express.Multer.File[] },
    @Request() req
  ) {
    return this.inspectorlogService.createInspectorlog(createInspectorlogDto, files, req.user);
  }






  @ApiOperation({ summary: 'Get All Details' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Log Details Fetched Successfully',
  })
  @Get('logdetails/:status')
  @Auth()
  getLogDetails(@Param('status') status: string, @Request() req) {
    return this.inspectorlogService.getLogDetails(status, req.user);
  }

  @ApiOperation({ summary: 'Get Log Details By Id' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Log Details By Id Fetched Successfully',
  })
  @Auth()
  @Get(':id')
  getLogDetailsById(@Param('id') id: string, @Request() req) {
    return this.inspectorlogService.getLogDetailsById(id, req.user);
  }

  // @ApiOperation({ summary: 'Update Log Details By Id' })
  // @ApiResponse({
  //   status: HttpStatus.CREATED,
  //   description: 'Log Details Updated Successfully',
  // })
  // @ApiConsumes('multipart/form-data')
  // @Auth()
  // @Put(':id')
  // @UseInterceptors(
  //   FileFieldsInterceptor(
  //     [
  //       { name: 'attachment', maxCount: 1 }, // newlogs
  //       { name: 'itemAttachments', maxCount: 100 }, // items
  //     ],
  //     multerOptions,
  //   ),
  // )
  // updateLogDetails(
  //   @Param('id') id: string,
  //   @Body() UpdateInspectorlogDto: UpdateInspectorlogDto,
  //   @UploadedFiles() files: { attachment?: Express.Multer.File[], itemAttachments?: Express.Multer.File[] },
  //   @Request() req
  // ) {
  //   return this.inspectorlogService.updateLogDetails(id, UpdateInspectorlogDto, files, req.user);
  // }

  @ApiOperation({ summary: 'Update Log Details By Id' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Log Details Updated Successfully',
  })
  @ApiConsumes('multipart/form-data')
  @Auth()
  @Put(':id')
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'attachment', maxCount: 1 },
      ],
      multerOptions,
    ),
  )
  updateLogDetails(
    @Param('id') id: string,
    @Body(new ValidationPipe({ transform: true })) dto: UpdateInspectorlogDto,
    @UploadedFiles() files: {
      attachment?: Express.Multer.File[];
    },
    @Request() req,
  ) {
    return this.inspectorlogService.updateLogDetails(id, dto, files, req.user);
  }


  // @ApiOperation({ summary: 'Update Log Details Head Section By Id' })
  // @ApiResponse({
  //   status: HttpStatus.CREATED,
  //   description: 'Head Section Log Details Updated Successfully',
  // })
  // @ApiConsumes('multipart/form-data')
  // @Auth()
  // @Put('updatelogdetailsheadsection/:id')
  // @UseInterceptors(
  //   FileFieldsInterceptor(
  //     [
  //       { name: 'attachment', maxCount: 1 }, // newlogs
  //       // { name: 'itemAttachments', maxCount: 100 }, // items
  //     ],
  //     multerOptions,
  //   ),
  // )
  // updateLogDetailsHeadSection(
  //   @Param('id') id: string,
  //   @Body() UpdateInspectorlogDto: UpdateInspectorlogDto,
  //   @UploadedFiles() files: { attachment?: Express.Multer.File[] },
  //   @Request() req
  // ) {
  //   return this.inspectorlogService.updateLogDetailsHeadSection(id, UpdateInspectorlogDto, files, req.user);
  // }

  @ApiOperation({ summary: 'Update Log Status By Storekeeper' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Log Updated Successfully By Storekeeper',
  })
  @Auth()
  @Put('editstorestatus/:id')
  editStoreStatus(
    @Param('id') id: string,
    @Body() body: UpdateStatusDto,
    @Request() req,
  ) {
    return this.inspectorlogService.editStoreStatus(id, body.status, req.user);
  }



  @ApiOperation({ summary: 'Upload Item Image' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Item Image Updated Successfully',
  })
  @ApiConsumes('multipart/form-data')
  @Auth()
  @Post('addimage')
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'itemAttachments', maxCount: 1 }, // items
      ],
      multerOptions,
    ),
  )
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        itemIndex: { type: 'number', example: 1 },
        itemAttachments: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  addImage(
    @UploadedFiles()
    files: {
      itemAttachments?: Express.Multer.File[];
    },
    @Body() body: AddImageDto,
    @Request() req,
  ) {
    return this.inspectorlogService.addImage(files, body.itemIndex, req.user);
  }

  @ApiOperation({ summary: 'Delete Items by id' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Delete Items by id',
  })
  @Auth()
  @Delete('deleteitems/:id')
  async deleteItems(@Param('id') id: string) {
    return this.inspectorlogService.deleteItems(id);
  }

}
