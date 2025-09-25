import { PartialType } from '@nestjs/mapped-types';
import { CreateVendormasterDto } from './create-vendormaster.dto';

export class UpdateVendormasterDto extends PartialType(CreateVendormasterDto) {}
