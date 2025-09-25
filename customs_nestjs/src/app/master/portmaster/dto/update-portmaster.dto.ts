import { PartialType } from '@nestjs/mapped-types';
import { CreatePortmasterDto } from './create-portmaster.dto';

export class UpdatePortmasterDto extends PartialType(CreatePortmasterDto) {}
