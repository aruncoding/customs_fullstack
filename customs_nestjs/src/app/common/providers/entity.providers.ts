/* eslint-disable prettier/prettier */
import { DataSource } from 'typeorm';
import { UsersEntity } from 'src/app/user/userlogin/entity/users.entity';
import { RolemasterEntity } from 'src/app/master/rolemaster/entity/rolemaster.entity';
import { MenuMasterEntity } from 'src/app/master/menumaster/entities/menumaster.entity';
import { RoleaccessEntity } from 'src/app/master/roleaccess/entities/roleaccess.entity';
import { PortmasterEntity } from 'src/app/master/portmaster/entities/portmaster.entity';
import { NewLogsEntity } from 'src/app/logmanagement/inspectorlog/entities/logs.entity';
import { ItemsEntity } from 'src/app/logmanagement/inspectorlog/entities/itemdetails.entity';
import { ReasonmasterEntity } from 'src/app/master/reasonmaster/entities/reasonmaster.entity';
import { ItemtypemasterEntity } from 'src/app/master/itemtypemaster/entities/itemtypemaster.entity';
import { VendormasterEntity } from 'src/app/master/vendormaster/entities/vendormaster.entity';
import { ItemAttachmentEntity } from 'src/app/logmanagement/inspectorlog/entities/itemattachment.entity';
import { WarehousemasterEntity } from 'src/app/warehousemanagement/warehousemaster/entities/warehousemaster.entity';
import { RowMasterEntity } from 'src/app/warehousemanagement/warehousemaster/entities/rowmaster.entity';
import { ShelfmasterEntity } from 'src/app/warehousemanagement/warehousemaster/entities/shelf.entity';
import { SectionmasterEntity } from 'src/app/warehousemanagement/warehousemaster/entities/section.entity';
export const tenantEntityProviders = [
  {
    provide: 'ROLEMASTER_REPOSITORY',
    useFactory: (dataSource: DataSource) =>
      dataSource.getRepository(RolemasterEntity),
    inject: [DataSource],
  },
  {
    provide: 'USERS_REPOSITORY',
    useFactory: (dataSource: DataSource) =>
      dataSource.getRepository(UsersEntity),
    inject: [DataSource],
  },
  {
    provide: 'MENUMASTER_REPOSITORY',
    useFactory: (dataSource: DataSource) =>
      dataSource.getRepository(MenuMasterEntity),
    inject: [DataSource],
  },
  {
    provide: 'ROLEACCESS_REPOSITORY',
    useFactory: (dataSource: DataSource) =>
      dataSource.getRepository(RoleaccessEntity),
    inject: [DataSource],
  },
  {
    provide: 'REASONMASTER_REPOSITORY',
    useFactory: (dataSource: DataSource) =>
      dataSource.getRepository(ReasonmasterEntity),
    inject: [DataSource],
  },
  {
    provide: 'PORTMASTER_REPOSITORY',
    useFactory: (dataSource: DataSource) =>
      dataSource.getRepository(PortmasterEntity),
    inject: [DataSource],
  },
  {
    provide: 'LOGS_REPOSITORY',
    useFactory: (dataSource: DataSource) =>
      dataSource.getRepository(NewLogsEntity),
    inject: [DataSource],
  },
  {
    provide: 'ITEMSDETAILS_REPOSITORY',
    useFactory: (dataSource: DataSource) =>
      dataSource.getRepository(ItemsEntity),
    inject: [DataSource],
  },
  {
    provide: 'ITEMSTYPEMASTER_REPOSITORY',
    useFactory: (dataSource: DataSource) =>
      dataSource.getRepository(ItemtypemasterEntity),
    inject: [DataSource],
  },
  {
    provide: 'VENDORMASTER_REPOSITORY',
    useFactory: (dataSource: DataSource) =>
      dataSource.getRepository(VendormasterEntity),
    inject: [DataSource],
  },
  {
    provide: 'ITEMATTACHMENT_REPOSITORY',
    useFactory: (dataSource: DataSource) =>
      dataSource.getRepository(ItemAttachmentEntity),
    inject: [DataSource],
  },
  {
    provide: 'WAREHOUSEMASTER_REPOSITORY',
    useFactory: (dataSource: DataSource) =>
      dataSource.getRepository(WarehousemasterEntity),
    inject: [DataSource],
  },
  {
    provide: 'ROWMASTER_REPOSITORY',
    useFactory: (dataSource: DataSource) =>
      dataSource.getRepository(RowMasterEntity),
    inject: [DataSource],
  },
  {
    provide: 'SHELFMASTER_REPOSITORY',
    useFactory: (dataSource: DataSource) =>
      dataSource.getRepository(ShelfmasterEntity),
    inject: [DataSource],
  },
  {
    provide: 'SECTIONMASTER_REPOSITORY',
    useFactory: (dataSource: DataSource) =>
      dataSource.getRepository(SectionmasterEntity),
    inject: [DataSource],
  },
];
