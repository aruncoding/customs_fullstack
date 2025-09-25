import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class SignupDto {
  @ApiProperty({
    example: 'john.doe@gmail.com',
    description: 'Personal email of the user, must be unique and valid',
  })
  @IsEmail()
  personalEmail: string;

  @ApiProperty({
    example: 'superadmin@gmail.com',
    description: 'Official company email of the user, must be valid',
  })
  @IsEmail()
  officialEmail: string;

  @ApiProperty({
    example: 'Mindz@123',
    description:
      'Password for the user account (min length 6). Should contain letters, numbers, and special characters.',
  })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiPropertyOptional({
    example: 'Mr.',
    description: 'Title of the user (e.g., Mr., Ms., Dr.)',
  })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiProperty({
    example: 'John',
    description: 'First name of the user',
  })
  @IsNotEmpty()
  @IsString()
  firstName: string;

  @ApiPropertyOptional({
    example: 'Alexander',
    description: 'Middle name of the user',
  })
  @IsOptional()
  @IsString()
  middleName?: string;

  @ApiPropertyOptional({
    example: 'Doe',
    description: 'Last name of the user',
  })
  @IsOptional()
  @IsString()
  lastName?: string;

  @ApiPropertyOptional({
    example: 'Male',
    description: 'Gender of the user (e.g., Male, Female, Other)',
  })
  @IsOptional()
  @IsString()
  gender?: string;

  @ApiPropertyOptional({
    example: '1990-05-15',
    description: 'Date of birth of the user (YYYY-MM-DD)',
    type: String,
  })
  @IsOptional()
  dateOfBirth?: Date;

  @ApiPropertyOptional({
    example: '9876543210',
    description: 'Contact number of the user',
  })
  @IsOptional()
  contactNumber?: string;

  @ApiPropertyOptional({
    example: '04584c5c-580f-4993-b3b6-3efc6f873247',
    description: 'Role ID of the user (UUID referencing the role table)',
  })
  @IsOptional()
  roleId?: string;

  @ApiPropertyOptional({
    example: '1b41d649-58e6-4684-be30-f53bb5e20dac',
    description: 'Port ID of the user (UUID referencing the portmaster table)',
  })
  @IsOptional()
  portId?: string;

  @ApiPropertyOptional({
    example: '7ebe70e6-8961-11f0-93bb-c4651687e797',
    description: 'uuid ID of the Warehouse (UUID referencing the Warehouse table)',
  })
  @IsOptional()
  warehouseId?: string;
}
