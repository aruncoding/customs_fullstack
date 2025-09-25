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

export class UpdateInspectorlogDto {
  @IsOptional()
  date: string;

  @IsOptional()
  name: string;

  @IsOptional()
  nationality: string;

  @IsOptional()
  id: string;

  @IsOptional()
  storeId: string;

  @IsOptional()
  phoneNumber: string;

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
      { id: '2b7e7b73-5fd2-45b1-98bf-e536c488d38e', itemDescription: 'Cheking for laptop', quantity: 1, reasonId: "1b41d649-58e6-4684-fg30-f53bb5e20dac", itemTypeId: '1b41d649-58e6-4684-fg30-f53cd5e20dac', inspectorAttachmentId: '29630267-af12-4641-a5a7-4f85050d4f97', vendorId: '1b41d649-58e6-4684-be30-e45bb8e61dac', storekeeperAttachmentId: '29630267-af12-4641-a5a7-4f85050d4f97', storeVerify: false, allCheck: false, warehouseTypeId: '7ebe70e6-8961-11f0-93bb-c4651687e797', rowTypeId: '0ce44366-8962-11f0-93bb-c4651687e797', shelfTypeId: 'deda6804-8962-11f0-93bb-c4651687e797', sectionTypeId: '9c38fab6-896b-11f0-93bb-c4651687e797' },
      { id: '2b7e7b73-5fd2-45b1-98bf-e536c488d38e', itemDescription: 'Cheking for laptop', quantity: 1, reasonId: "1b41d649-58e6-4684-fg30-f53bb5e20dac", itemTypeId: '1b41d649-58e6-4684-fg30-f53cd5e20dac', inspectorAttachmentId: '29630267-af12-4641-a5a7-4f85050d4f97', vendorId: '1b41d649-58e6-4684-be30-e45bb8e61dac', storekeeperAttachmentId: '29630267-af12-4641-a5a7-4f85050d4f97', storeVerify: false, allCheck: false, warehouseTypeId: '7ebe70e6-8961-11f0-93bb-c4651687e797', rowTypeId: '0ce44366-8962-11f0-93bb-c4651687e797', shelfTypeId: 'deda6804-8962-11f0-93bb-c4651687e797', sectionTypeId: '9c38fab6-896b-11f0-93bb-c4651687e797' },
    ],
    description: 'items listing',
  })
  // @IsArray()
  @IsOptional()
  items: string[];

}

