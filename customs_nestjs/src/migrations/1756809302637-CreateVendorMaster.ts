import { MigrationInterface, QueryRunner, Table } from 'typeorm';
import { Logger } from '@nestjs/common';

export class CreateVendorMaster1756809302637 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        const tableExists = await queryRunner.hasTable('vendormaster');
        if (!tableExists) {
            await queryRunner.createTable(
                new Table({
                    name: 'vendormaster',
                    columns: [
                        {
                            name: 'id',
                            type: 'varchar',
                            length: '36',
                            isPrimary: true,
                            isNullable: false,
                        },
                        {
                            name: 'vendorName',
                            type: 'varchar',
                            length: '250',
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
            Logger.log('vendormaster Table Created Successfully');
        }
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
