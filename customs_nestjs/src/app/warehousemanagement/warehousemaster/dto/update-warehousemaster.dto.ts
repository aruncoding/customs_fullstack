import { PartialType } from '@nestjs/mapped-types';
import { CreateWarehousemasterDto } from './create-warehousemaster.dto';

export class UpdateWarehousemasterDto extends PartialType(CreateWarehousemasterDto) {}
