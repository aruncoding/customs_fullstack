import { PartialType } from '@nestjs/mapped-types';
import { CreateRoleaccessDto } from './create-roleaccess.dto';

export class UpdateRoleaccessDto extends PartialType(CreateRoleaccessDto) {}
