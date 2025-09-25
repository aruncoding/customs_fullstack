/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-return */
import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsArray,
  ValidateNested,
  IsInt,
  Min,

} from 'class-validator';
import { plainToInstance, Transform, Type } from 'class-transformer';
import { flatten } from '@nestjs/common';


export class CreateInspectorlogDto {
  @ApiProperty({ example: '2025-08-28' })
  @IsOptional()
  date: string;

  @ApiProperty({ example: 'Mohammed Ali Khan' })
  @IsOptional()
  name: string;

  @ApiProperty({ example: 'Qatar' })
  @IsOptional()
  nationality: string;

  @ApiProperty({ example: '28976543210' })
  @IsOptional()
  id: string;

  @ApiProperty({ example: '1b41d649-58e6-4684-be30-f53bb5e20dac' })
  @IsOptional()
  storeId: string;

  @ApiProperty({ example: '+97455678901' })
  @IsOptional()
  phoneNumber: string;

  @ApiProperty({ example: '1b41d649-58e6-4684-be30-f53bb5e20dac' })
  @IsOptional()
  portId: string;

  @ApiProperty({
    type: 'string',
    format: 'binary',
    required: false,
    description: 'Attachment file (optional) for the inspection log',
  })
  @IsOptional()
  attachment?: string;

  @ApiProperty({
    example: [
      { itemDescription: 'Cheking for laptop',  quantity: 1, reasonId: "1b41d649-58e6-4684-fg30-f53bb5e20dac", itemTypeId: '1b41d649-58e6-4684-fg30-f53cd5e20dac', inspectorAttachmentId:'29630267-af12-4641-a5a7-4f85050d4f97',vendorId:'1b41d649-58e6-4684-be30-e45bb8e61dac',storekeeperAttachmentId:'29630267-af12-4641-a5a7-4f85050d4f97',storeVerify:false,allCheck:false, warehouseTypeId:'7ebe70e6-8961-11f0-93bb-c4651687e797', rowTypeId: '0ce44366-8962-11f0-93bb-c4651687e797', shelfTypeId: 'deda6804-8962-11f0-93bb-c4651687e797', sectionTypeId:'9c38fab6-896b-11f0-93bb-c4651687e797' },
       { itemDescription: 'Cheking for laptop',  quantity: 1, reasonId: "1b41d649-58e6-4684-fg30-f53bb5e20dac", itemTypeId: '1b41d649-58e6-4684-fg30-f53cd5e20dac', inspectorAttachmentId:'29630267-af12-4641-a5a7-4f85050d4f97',vendorId:'1b41d649-58e6-4684-be30-e45bb8e61dac',storekeeperAttachmentId:'29630267-af12-4641-a5a7-4f85050d4f97',storeVerify:false,allCheck:false, warehouseTypeId:'7ebe70e6-8961-11f0-93bb-c4651687e797', rowTypeId: '0ce44366-8962-11f0-93bb-c4651687e797', shelfTypeId: 'deda6804-8962-11f0-93bb-c4651687e797', sectionTypeId:'9c38fab6-896b-11f0-93bb-c4651687e797' },
    ],
    description: 'items listing',
  })
  @IsArray()
  @IsOptional()
  items: string[];

}
