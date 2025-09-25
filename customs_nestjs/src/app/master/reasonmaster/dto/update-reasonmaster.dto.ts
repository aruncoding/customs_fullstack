import { PartialType } from '@nestjs/mapped-types';
import { CreateReasonmasterDto } from './create-reasonmaster.dto';

export class UpdateReasonmasterDto extends PartialType(CreateReasonmasterDto) {}
