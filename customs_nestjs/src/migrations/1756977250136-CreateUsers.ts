import { Logger } from "@nestjs/common";
import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateUsers1756977250136 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        const tableExists = await queryRunner.hasTable('users');
        if (!tableExists) {
            await queryRunner.createTable(
                new Table({
                    name: 'users',
                    columns: [
                        {
                            name: 'id',
                            type: 'varchar',
                            length: '36',
                            isPrimary: true,
                            isNullable: false,
                        },
                        {
                            name: 'personalEmail',
                            type: 'varchar',
                            length: '150',
                            isNullable: true,
                            default: null,
                        },
                        {
                            name: 'officialEmail',
                            type: 'varchar',
                            length: '150',
                            isNullable: true,
                            default: null,
                        },
                        {
                            name: 'hashedPassword',
                            type: 'text',
                            isNullable: false,
                        },
                        {
                            name: 'Password',
                            type: 'text',
                            isNullable: false,
                        },
                        {
                            name: 'token',
                            type: 'text',
                            default: null,
                            isNullable: true,
                        },
                        {
                            name: 'title',
                            type: 'varchar',
                            length: '200',
                            isNullable: true,
                            default: null,
                        },
                        {
                            name: 'firstName',
                            type: 'varchar',
                            length: '200',
                            isNullable: true,
                            default: null,
                        },
                        {
                            name: 'middleName',
                            type: 'varchar',
                            length: '200',
                            isNullable: true,
                            default: null,
                        },
                        {
                            name: 'lastName',
                            type: 'varchar',
                            length: '200',
                            isNullable: true,
                            default: null,
                        },
                        {
                            name: 'gender',
                            type: 'varchar',
                            length: '10',
                            isNullable: true,
                            default: null,
                        },
                        {
                            name: 'dateOfBirth',
                            type: 'date',
                            isNullable: true,
                            default: null,
                        },
                        {
                            name: 'contactNumber',
                            type: 'varchar',
                            length: '10',
                            isNullable: true,
                            default: null,
                        },
                        {
                            name: 'roleId',
                            type: 'varchar',
                            length: '70',
                            default: null,
                            isNullable: true,
                        },
                        {
                            name: 'portId',
                            type: 'varchar',
                            length: '70',
                            default: null,
                            isNullable: true,
                        },
                        {
                            name: 'warehouseId',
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
                            columnNames: ['roleId'],
                            referencedTableName: 'rolemaster',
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
                            columnNames: ['createdBy'],
                            referencedTableName: 'users',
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
                    ],
                }),
                true,
            );
            Logger.log('users Table Created Successfully');
        }
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
