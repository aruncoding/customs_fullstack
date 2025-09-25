 
 
import { Logger } from "@nestjs/common";
import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class Roleaccess1756791294267 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        const tableExists = await queryRunner.hasTable('roleaccess');
        if (!tableExists) {
            await queryRunner.createTable(
                new Table({
                    name: 'roleaccess',
                    columns: [
                        {
                            name: 'id',
                            type: 'varchar',
                            length: '36',
                            isPrimary: true,
                            isNullable: false,
                        },
                        {
                            name: 'roleId',
                            type: 'varchar',
                            length: '70',
                            default: null,
                            isNullable: true,
                        },
                        {
                            name: 'menuId',
                            type: 'varchar',
                            length: '70',
                            default: null,
                            isNullable: true,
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
                            columnNames: ['roleId'],
                            referencedTableName: 'rolemaster',
                            referencedColumnNames: ['id'],
                            onDelete: 'SET NULL',
                            onUpdate: 'CASCADE',
                        },
                        {
                            columnNames: ['menuId'],
                            referencedTableName: 'menumaster',
                            referencedColumnNames: ['id'],
                            onDelete: 'SET NULL',
                            onUpdate: 'CASCADE',
                        },
                    ],
                }),
                true,
            );
            Logger.log('roleaccess Table Created Successfully');
        }
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
