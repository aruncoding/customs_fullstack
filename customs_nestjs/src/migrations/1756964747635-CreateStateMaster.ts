import { MigrationInterface, QueryRunner, Table } from 'typeorm';
import { Logger } from '@nestjs/common';

export class CreateStateMaster1756964747635 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        const stateExists = await queryRunner.hasTable('statemaster');
        if (!stateExists) {
            await queryRunner.createTable(
                new Table({
                    name: 'statemaster',
                    columns: [
                        {
                            name: 'id',
                            type: 'varchar',
                            length: '36',
                            isPrimary: true,
                        },
                        {
                            name: 'statename',
                            type: 'varchar',
                            length: '100',
                            isNullable: false,
                        },
                        {
                            name: 'isDeleted',
                            type: 'boolean',
                            default: 'false',
                        },
                        {
                            name: 'createdAt',
                            type: 'datetime',
                            default: 'CURRENT_TIMESTAMP',
                        },
                        {
                            name: 'updatedAt',
                            type: 'datetime',
                            default: 'CURRENT_TIMESTAMP',
                        },
                    ],
                }),
                true,
            );
            Logger.log('statemaster Table Created Successfully');
        }
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
