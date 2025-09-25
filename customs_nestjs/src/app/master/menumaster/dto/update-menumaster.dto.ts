import { PartialType } from '@nestjs/mapped-types';
import { CreateMenumasterDto } from './create-menumaster.dto';

export class UpdateMenumasterDto extends PartialType(CreateMenumasterDto) {}
