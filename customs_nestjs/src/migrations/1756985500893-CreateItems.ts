import { Logger } from "@nestjs/common";
import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateItems1756985500893 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        const tableExists = await queryRunner.hasTable('items');
        if (!tableExists) {
            await queryRunner.createTable(
                new Table({
                    name: 'items',
                    columns: [
                        {
                            name: 'id',
                            type: 'varchar',
                            length: '36',
                            isPrimary: true,
                            isNullable: false,
                        },
                        {
                            name: 'logId',
                            type: 'varchar',
                            length: '36',
                            isNullable: true,
                            default: null
                        },
                        {
                            name: 'reasonId',
                            type: 'varchar',
                            length: '36',
                            isNullable: true,
                            default: null
                        },
                        {
                            name: 'vendorId',
                            type: 'varchar',
                            length: '36',
                            isNullable: true,
                            default: null
                        },
                        {
                            name: 'itemTypeId',
                            type: 'varchar',
                            length: '36',
                            isNullable: true,
                            default: null
                        },
                        {
                            name: 'warehouseId',
                            type: 'varchar',
                            length: '36',
                            isNullable: true,
                            default: null
                        },
                        {
                            name: 'rowId',
                            type: 'varchar',
                            length: '36',
                            isNullable: true,
                            default: null
                        },
                        {
                            name: 'shelfId',
                            type: 'varchar',
                            length: '36',
                            isNullable: true,
                            default: null
                        },
                        {
                            name: 'sectionId',
                            type: 'varchar',
                            length: '36',
                            isNullable: true,
                            default: null
                        },
                        {
                            name: 'inspectorAttachmentId',
                            type: 'varchar',
                            length: '36',
                            isNullable: true,
                            default: null
                        },
                        {
                            name: 'storekeeperAttachmentId',
                            type: 'varchar',
                            length: '36',
                            isNullable: true,
                            default: null
                        },
                        {
                            name: 'itemDescription',
                            type: 'varchar',
                            length: '255',
                            isNullable: true,
                            default: null,
                        },
                        {
                            name: 'quantity',
                            type: 'int',
                            isNullable: true,
                            default: null,
                        },
                        {
                            name: 'capacity',
                            type: 'bigint',
                            isNullable: true,
                            default: null,
                        },
                        {
                            name: 'itemRefTag',
                            type: 'varchar',
                            length: '100',
                            isNullable: false,
                        },
                        {
                            name: 'storeVerify',
                            type: 'boolean',
                            isNullable: false,
                            default: false,
                        },
                        {
                            name: 'allCheck',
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
                            name: 'updatedBy',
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
                            columnNames: ['logId'],
                            referencedTableName: 'newlogs',
                            referencedColumnNames: ['id'],
                            onDelete: 'CASCADE',
                            onUpdate: 'CASCADE',
                        },
                        {
                            columnNames: ['createdBy'],
                            referencedTableName: 'users',
                            referencedColumnNames: ['id'],
                            onDelete: 'SET NULL',
                            onUpdate: 'CASCADE',
                        },
                        {
                            columnNames: ['updatedBy'],
                            referencedTableName: 'users',
                            referencedColumnNames: ['id'],
                            onDelete: 'SET NULL',
                            onUpdate: 'CASCADE',
                        },
                        {
                            columnNames: ['reasonId'],
                            referencedTableName: 'reasonmaster',
                            referencedColumnNames: ['id'],
                            onDelete: 'SET NULL',
                            onUpdate: 'CASCADE',
                        },
                        {
                            columnNames: ['itemTypeId'],
                            referencedTableName: 'itemtypemaster',
                            referencedColumnNames: ['id'],
                            onDelete: 'SET NULL',
                            onUpdate: 'CASCADE',
                        },
                        {
                            columnNames: ['vendorId'],
                            referencedTableName: 'vendormaster',
                            referencedColumnNames: ['id'],
                            onDelete: 'SET NULL',
                            onUpdate: 'CASCADE',
                        },
                        {
                            columnNames: ['inspectorAttachmentId'],
                            referencedTableName: 'itemattachment',
                            referencedColumnNames: ['id'],
                            onDelete: 'SET NULL',
                            onUpdate: 'CASCADE',
                        },
                        {
                            columnNames: ['storekeeperAttachmentId'],
                            referencedTableName: 'itemattachment',
                            referencedColumnNames: ['id'],
                            onDelete: 'SET NULL',
                            onUpdate: 'CASCADE',
                        },
                        {
                            columnNames: ['warehouseId'],
                            referencedTableName: 'warehousemaster',
                            referencedColumnNames: ['id'],
                            onDelete: 'SET NULL',
                            onUpdate: 'CASCADE',
                        },
                        {
                            columnNames: ['rowId'],
                            referencedTableName: 'rowmaster',
                            referencedColumnNames: ['id'],
                            onDelete: 'SET NULL',
                            onUpdate: 'CASCADE',
                        },
                        {
                            columnNames: ['shelfId'],
                            referencedTableName: 'shelfmaster',
                            referencedColumnNames: ['id'],
                            onDelete: 'SET NULL',
                            onUpdate: 'CASCADE',
                        },
                        {
                            columnNames: ['sectionId'],
                            referencedTableName: 'sectionmaster',
                            referencedColumnNames: ['id'],
                            onDelete: 'SET NULL',
                            onUpdate: 'CASCADE',
                        },
                    ],
                }),
                true,
            );
            Logger.log('items Table Created Successfully');
        }
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
