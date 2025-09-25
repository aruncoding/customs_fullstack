import { ApiProperty } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';
import { ApprovalStatus } from '../entities/logs.entity';

export class UpdateStatusDto {
  @ApiProperty({ enum: ApprovalStatus })
  @IsEnum(ApprovalStatus)
  status: ApprovalStatus;
}