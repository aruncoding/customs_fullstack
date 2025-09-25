import { Logger } from "@nestjs/common";
import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateRowMaster1756966164694 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        if (!(await queryRunner.hasTable("rowmaster"))) {
            await queryRunner.createTable(
                new Table({
                    name: "rowmaster",
                    columns: [
                        {
                            name: "id",
                            type: "varchar",
                            length: "36",
                            isPrimary: true,
                        },
                        {
                            name: "rowname",
                            type: "varchar",
                            length: "100",
                            isNullable: false,
                        },
                        {
                            name: "warehouseId",
                            type: "varchar",
                            length: "36",
                            isNullable: false,
                        },
                        {
                            name: "capacity",
                            type: "int",
                            isNullable: false,
                            default: 0,
                        },
                        {
                            name: "usedCapacity",
                            type: "int",
                            isNullable: false,
                            default: 0,
                        },
                        {
                            name: "isDeleted",
                            type: "boolean",
                            default: "false",
                        },
                        {
                            name: "createdAt",
                            type: "datetime",
                            default: "CURRENT_TIMESTAMP",
                        },
                        {
                            name: "updatedAt",
                            type: "datetime",
                            default: "CURRENT_TIMESTAMP",
                        },
                    ],
                    foreignKeys: [
                        {
                            columnNames: ["warehouseId"],
                            referencedTableName: "warehousemaster",
                            referencedColumnNames: ["id"],
                            onDelete: "CASCADE",
                            onUpdate: "CASCADE",
                        },
                    ],
                }),
                true
            );
            Logger.log("rowmaster Table Created Successfully");
        }
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
