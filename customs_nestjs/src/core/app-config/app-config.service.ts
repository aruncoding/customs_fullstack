import { DotenvParseOutput, parse } from 'dotenv';
import { readFileSync } from 'fs';
import * as Joi from 'joi';

export class AppConfigService {
  private readonly envConfig: DotenvParseOutput;

  constructor(filePath: string) {
    const parsedConfig = parse(readFileSync(filePath || '.env')); // Use .env as default
    this.envConfig = this.validateInput(parsedConfig);
  }

  /**
   * Ensures all needed variables are set, and returns the validated JavaScript object
   * including the applied default values.
   */
  private validateInput(parsedConfig: DotenvParseOutput): DotenvParseOutput {
    const envVarsSchema: Joi.ObjectSchema = Joi.object({
      NODE_ENV: Joi.string()
        .valid('development', 'production', 'test', 'provision')
        .default('development'),
      DATABASE_TYPE: Joi.string()
        .valid(
          'cockroachdb',
          'cordova',
          'mariadb',
          'mongodb',
          'mssql',
          'mysql',
          'nativescript',
          'oracle',
          'postgres',
          'react-native',
          'sqlite',
          'sqljs',
        )
        .required(),
      DATABASE_HOST: Joi.string().required(),
      DATABASE_PORT: Joi.number().required(),
      DATABASE_USERNAME: Joi.string().required(),
      DATABASE_PASSWORD: Joi.string().required(),
      DATABASE_NAME: Joi.string().required(),
      DATABASE_LOGGING: Joi.boolean().default(false),
      JWT_SECRET: Joi.string().required(),
      PORT: Joi.number().default(3000),
    });

    const validationOptions: Joi.ValidationOptions = {
      allowUnknown: true,
      abortEarly: false,
    };

    const { error, value: validatedEnvConfig } = envVarsSchema.validate(
      parsedConfig,
      validationOptions,
    );
    if (error) {
      throw new Error(
        `Config validation error: ${error.details.map((err) => err.message).join(', ')}`,
      );
    }
    return validatedEnvConfig;
  }

  /**
   * Generic getter
   */
  get(key: string): any {
    return this.envConfig[key];
  }

  /**
   * Getters for environment variables
   */
  public get isDev(): boolean {
    return this.envConfig.NODE_ENV === 'development';
  }

  public get isProd(): boolean {
    return this.envConfig.NODE_ENV === 'production';
  }

  public get isTest(): boolean {
    return this.envConfig.NODE_ENV === 'test';
  }

  public get databaseType(): string {
    return this.envConfig.DATABASE_TYPE;
  }

  public get databaseHost(): string {
    return this.envConfig.DATABASE_HOST;
  }

  public get databasePort(): number {
    return +this.envConfig.DATABASE_PORT;
  }

  public get databaseUsername(): string {
    return this.envConfig.DATABASE_USERNAME;
  }

  public get databasePassword(): string {
    return this.envConfig.DATABASE_PASSWORD;
  }

  public get databaseName(): string {
    return this.envConfig.DATABASE_NAME;
  }

  public get databaseLogging(): boolean {
    return Boolean(this.envConfig.DATABASE_LOGGING);
  }

  public get jwtSecret(): string {
    return this.envConfig.JWT_SECRET;
  }

  public get port(): number {
    return +this.envConfig.PORT;
  }
}
