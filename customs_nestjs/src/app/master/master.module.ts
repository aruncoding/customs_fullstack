import { Module } from '@nestjs/common';
import { RolemasterModule } from './rolemaster/rolemaster.module';
import { MenumasterModule } from './menumaster/menumaster.module';
import { RoleaccessModule } from './roleaccess/roleaccess.module';
import { PortmasterModule } from './portmaster/portmaster.module';
import { ReasonmasterModule } from './reasonmaster/reasonmaster.module';
import { ItemtypemasterModule } from './itemtypemaster/itemtypemaster.module';
import { VendormasterModule } from './vendormaster/vendormaster.module';
@Module({
  imports: [
    RolemasterModule,
    MenumasterModule,
    RoleaccessModule,
    PortmasterModule,
    ReasonmasterModule,
    ItemtypemasterModule,
    VendormasterModule,
  ],
})
export class MasterModule {}
