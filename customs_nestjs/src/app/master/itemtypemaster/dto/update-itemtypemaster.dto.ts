import { PartialType } from '@nestjs/mapped-types';
import { CreateItemtypemasterDto } from './create-itemtypemaster.dto';

export class UpdateItemtypemasterDto extends PartialType(CreateItemtypemasterDto) {}
