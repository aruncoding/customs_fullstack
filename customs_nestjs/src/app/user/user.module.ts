import { Module } from '@nestjs/common';
import { UserloginModule } from './userlogin/userlogin.module';
@Module({
  imports: [UserloginModule],
  controllers: [],
  providers: [],
  exports: [],
})
export class UserModule {}
