import { Module } from '@nestjs/common';
import { tenantEntityProviders } from './entity.providers';
@Module({
  providers: [...tenantEntityProviders],
  exports: [...tenantEntityProviders],
})
export class ProvidersModule {}
