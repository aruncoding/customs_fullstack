/* eslint-disable @typescript-eslint/require-await */
import { Module } from '@nestjs/common';
import { UserloginController } from './userlogin.controller';
import { UserloginService } from './userlogin.service';
import { ProvidersModule } from 'src/app/common/providers/providers.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), // ✅ Ensures `.env` is loaded globally
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'), // ✅ Load from `.env`
        signOptions: { expiresIn: '24h' },
      }),
    }),
    ProvidersModule,
  ],
  controllers: [UserloginController],
  providers: [UserloginService],
})
export class UserloginModule {}
