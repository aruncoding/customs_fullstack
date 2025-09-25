import { Module } from '@nestjs/common';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { AppConfigModule } from '../app-config/app-config.module';
import { AppConfigService } from '../app-config/app-config.service';
import * as path from 'path';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [AppConfigModule],
      inject: [AppConfigService],
      useFactory: (config: AppConfigService) => {
        // Option 1: Using process.cwd() (recommended for root path reliability)
        const migrationsPath = path.join(
          process.cwd(),
          'dist',
          '**',
          'migrations',
          '*{.ts,.js}',
        );

        // Option 2: Using __dirname (less reliable with compiled dist folders)
        // const migrationsPath = path.join(__dirname, '../../../**/migrations/*{.ts,.js}');

        // console.log('Migrations path:', migrationsPath);

        return {
          type: config.databaseType,
          host: config.databaseHost,
          port: config.databasePort,
          database: config.databaseName,
          username: config.databaseUsername,
          password: config.databasePassword,
          entities: ['dist/**/*.entity.js'],
          migrations: [migrationsPath],
          retryAttempts: 3,
          verboseRetryLog: true,
          retryDelay: 3000,
          synchronize: false,
          logging: config.databaseLogging,
          useNewUrlParser: true,
          migrationsRun: true,
        } as TypeOrmModuleOptions;
      },
    }),
  ],
})
export class DatabaseModule {}
