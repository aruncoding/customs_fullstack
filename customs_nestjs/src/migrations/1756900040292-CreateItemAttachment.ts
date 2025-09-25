import { MigrationInterface, QueryRunner, Table } from 'typeorm';
import { Logger } from '@nestjs/common';

export class CreateItemAttachment1756900040292 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        const tableExists = await queryRunner.hasTable('itemattachment');
        if (!tableExists) {
            await queryRunner.createTable(
                new Table({
                    name: 'itemattachment',
                    columns: [
                        {
                            name: 'id',
                            type: 'varchar',
                            length: '36',
                            isPrimary: true,
                            isNullable: false,
                        },
                        {
                            name: 'itemIndex',
                            type: 'bigint', // or 'bigint' if you expect large values
                            isNullable: true,
                             default: null,
                        },
                        {
                            name: 'attachmentName',
                            type: 'longtext',
                            isNullable: true,
                            default: null,
                        },
                        {
                            name: 'attachmentPath',
                            type: 'longtext',
                            isNullable: true,
                            default: null,
                        },
                        {
                            name: 'roleType',
                            type: 'varchar',
                            length: '70',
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
                            default: true,
                        },
                        {
                            name: 'isDeleted',
                            type: 'boolean',
                            isNullable: false,
                            default: false,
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
                        {
                            name: 'createdBy',
                            type: 'varchar',
                            length: '70',
                            default: null,
                            isNullable: true,
                        },
                    ],
                    indices: [
                        {
                            columnNames: ['orderBy'],
                        },
                    ],
                    foreignKeys: [
                        {
                            columnNames: ['createdBy'],
                            referencedTableName: 'users',
                            referencedColumnNames: ['id'],
                            onDelete: 'SET NULL',
                            onUpdate: 'CASCADE',
                        },
                    ],
                }),
                true,
            );
            Logger.log('itemattachment Table Created Successfully');
        }
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
