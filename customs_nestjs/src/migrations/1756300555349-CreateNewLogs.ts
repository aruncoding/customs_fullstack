
import { MigrationInterface, QueryRunner, Table } from 'typeorm';
import { Logger } from '@nestjs/common';

export class CreateNewLogs1756300555349 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        const tableExists = await queryRunner.hasTable('newlogs');
        if (!tableExists) {
            await queryRunner.createTable(
                new Table({
                    name: 'newlogs',
                    columns: [
                        {
                            name: 'id',
                            type: 'varchar',
                            length: '36',
                            isPrimary: true,
                            isNullable: false,
                        },
                        {
                            name: 'userId',
                            type: 'varchar',
                            length: '70',
                            isNullable: false,
                        },
                        {
                            name: 'date',
                            type: 'varchar',
                            length: '50',
                            isNullable: false,
                        },
                        {
                            name: 'name',
                            type: 'varchar',
                            length: '200',
                            isNullable: false,
                        },
                        {
                            name: 'nationality',
                            type: 'varchar',
                            length: '100',
                            isNullable: false,
                        },
                        {
                            name: 'storeId',
                            type: 'varchar',
                            length: '200',
                            isNullable: true,
                            default: null,
                        },
                        {
                            name: 'portId',
                            type: 'varchar',
                            length: '200',
                            isNullable: true,
                            default: null,
                        },
                        {
                            name: 'phoneNumber',
                            type: 'varchar',
                            length: '15',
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
                            name: 'attachment',
                            type: 'longtext',
                            isNullable: true,
                            default: null,
                        },
                        {
                            name: 'reason',
                            type: 'longtext',
                            isNullable: true,
                            default: null,
                        },
                        {
                            name: 'logRefNo',
                            type: 'varchar',
                            length: '100',
                            isNullable: false,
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
                        {
                            name: 'Storestatus',
                            type: 'enum',
                            enum: ['Pending','Approved', 'Declined'],
                            default: "'Pending'",
                            isNullable: false,
                        },
                        {
                            name: 'HeadSectionstatus',
                            type: 'enum',
                            enum: ['Pending','Approved', 'Declined'],
                            default: "'Pending'",
                            isNullable: false,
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
                        {
                            columnNames: ['portId'],
                            referencedTableName: 'portmaster',
                            referencedColumnNames: ['id'],
                            onDelete: 'SET NULL',
                            onUpdate: 'CASCADE',
                        },
                        {
                            columnNames: ['storeId'],
                            referencedTableName: 'portmaster',
                            referencedColumnNames: ['id'],
                            onDelete: 'SET NULL',
                            onUpdate: 'CASCADE',
                        },
                    ],
                }),
                true,
            );
            Logger.log('newlogs Table Created Successfully');
        }
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
