import { MigrationInterface, QueryRunner, Table } from 'typeorm';
import { Logger } from '@nestjs/common';

export class CreateReasonMaster1756805449029 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        const tableExists = await queryRunner.hasTable('reasonmaster');
        if (!tableExists) {
            await queryRunner.createTable(
                new Table({
                    name: 'reasonmaster',
                    columns: [
                        {
                            name: 'id',
                            type: 'varchar',
                            length: '36',
                            isPrimary: true,
                            isNullable: false,
                        },
                        {
                            name: 'reasonName',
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
            Logger.log('reasonmaster Table Created Successfully');
        }
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
