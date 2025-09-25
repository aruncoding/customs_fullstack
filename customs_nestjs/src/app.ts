/* eslint-disable @typescript-eslint/no-floating-promises */
/* eslint-disable @typescript-eslint/no-require-imports */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { NestFactory } from '@nestjs/core';
import { v4 as uuid } from 'uuid';
import { CoreModule } from './core/core.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import contextService = require('request-context');
import { join } from 'path';
import * as express from 'express';
import * as bodyParser from 'body-parser';
import * as dotenv from 'dotenv';
import { ValidationPipe } from '@nestjs/common';

dotenv.config();

const ENV = process.env.NODE_ENV;

async function bootstrap() {
  const app = await NestFactory.create(CoreModule);
  const pathToFile = join(process.cwd(), './uploaded_files/');
  app.use('/api/v1/uploaded_files', express.static(pathToFile));
  console.log('pathToFile Environment:', pathToFile);

  app.setGlobalPrefix('/api/v1');
  app.use(contextService.middleware('request'));
  app.use(bodyParser.json({ limit: '50mb' }));
  app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));
  app.enableCors();

  app.use((req, res, next) => {
    req.setTimeout(600000);
    contextService.set('request:reqId', uuid());
    next();
  });

  // app.useGlobalPipes(
  //   new ValidationPipe({
  //     whitelist: true,            // strips properties not in DTO
  //     forbidNonWhitelisted: true, // throws error if unknown props
  //     transform: true,            // auto transform payloads to DTOs
  //   }),
  // );

  const options = new DocumentBuilder()
    .addBearerAuth()
    .setTitle('Qatar Custom API')
    .setDescription('The Qatar Custom API description')
    .setVersion('1.0')
    .addTag('Qatar')
    .addServer('http://localhost:3001')
    .build();

  const document = SwaggerModule.createDocument(app, options);
  SwaggerModule.setup('api', app, document);

  console.log('env port', process.env.PORT); // should work now ✅
  const port = process.env.PORT || 3000;

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server is running on http://localhost:${port}`);
  });
}

bootstrap()
  .then(() => {
    console.log('Application successfully started');
  })
  .catch((err) => {
    console.error('Error starting the application', err);
  });
