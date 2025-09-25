 
import { MigrationInterface, QueryRunner, Table } from 'typeorm';
import { Logger } from '@nestjs/common';

export class CreateMenuMaster1756271141372 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const tableExists = await queryRunner.hasTable('menumaster');
    if (!tableExists) {
      await queryRunner.createTable(
        new Table({
          name: 'menumaster',
          columns: [
            {
              name: 'id',
              type: 'varchar',
              length: '36',
              isPrimary: true,
              isNullable: false,
            },
            {
              name: 'name',
              type: 'varchar',
              length: '200',
              isNullable: true,
              default: null,
            },
            {
              name: 'displayName',
              type: 'varchar',
              length: '255',
              isNullable: true,
              default: null,
            },
            {
              name: 'iconName',
              type: 'varchar',
              length: '255',
              isNullable: true,
              default: null,
            },
            {
              name: 'route',
              type: 'varchar',
              length: '255',
              isNullable: true,
              default: null,
            },
            {
              name: 'backendRoute',
              type: 'varchar',
              length: '255',
              isNullable: true,
              default: null,
            },
            {
              name: 'parentMenuId',
              type: 'varchar',
              length: '70',
              default: null,
              isNullable: true,
            },
            {
              name: 'moduleCode',
              type: 'varchar',
              length: '255',
              isNullable: true,
              default: null,
            },
            {
              name: 'orderBy',
              type: 'int',
              isGenerated: true,
              generationStrategy: 'increment',
              isNullable: false,
            },
            {
              name: 'isActive',
              type: 'boolean',
              isNullable: false,
              default: 'true',
            },
            {
              name: 'isDeleted',
              type: 'boolean',
              isNullable: false,
              default: 'false',
            },
            {
              name: 'createdAt',
              type: 'datetime',
              isNullable: false,
              default: 'CURRENT_TIMESTAMP',
            },
            {
              name: 'updatedAt',
              type: 'datetime',
              isNullable: false,
              default: 'CURRENT_TIMESTAMP',
            },
          ],
          indices: [
            {
              columnNames: ['orderBy'],
            },
          ],
          foreignKeys: [
            {
              columnNames: ['parentMenuId'],
              referencedTableName: 'menumaster',
              referencedColumnNames: ['id'],
              onDelete: 'SET NULL',
              onUpdate: 'CASCADE',
            },
          ],
        }),
        true,
      );
      Logger.log('menumaster Table Created Successfully');
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
