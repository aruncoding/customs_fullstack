import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'superadmin@gmail.com', description: 'User Email' })
  @IsNotEmpty()
  useremail: string;

  @ApiProperty({ example: 'Mindz@123', description: 'User Password' })
  @IsNotEmpty()
  password: string;
}
