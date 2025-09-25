/* eslint-disable @typescript-eslint/no-unused-vars */
import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { ClassSerializerInterceptor } from '@nestjs/common';
import { AppConfigModule } from './app-config/app-config.module';
import { DatabaseModule } from './database/database.module';
import { AppModule } from 'src/app/app.module';
import {LoggingInterceptor} from './interceptor/logging.interceptor';
@Module({
  imports: [AppConfigModule, DatabaseModule, AppModule],
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: ClassSerializerInterceptor,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
  ],
})
export class CoreModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    // configure middlewares here if needed
  }
}
