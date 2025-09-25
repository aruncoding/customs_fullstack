/* eslint-disable @typescript-eslint/no-unused-vars */
import { MigrationInterface, QueryRunner, Table } from 'typeorm';
import { Logger } from '@nestjs/common';

export class CreateRoleMaster1756191547461 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const tableExists = await queryRunner.hasTable('rolemaster');
    if (!tableExists) {
      await queryRunner.createTable(
        new Table({
          name: 'rolemaster',
          columns: [
            {
              name: 'id',
              type: 'varchar',
              length: '36',
              isPrimary: true,
              isNullable: false,
            },
            {
              name: 'role',
              type: 'varchar',
              length: '100',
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
        }),
        true,
      );
      Logger.log('rolemaster Table Created Successfully');
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
