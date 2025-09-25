import { Logger } from "@nestjs/common";
import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateWarehouseMaster1756966082233 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        if (!(await queryRunner.hasTable("warehousemaster"))) {
            await queryRunner.createTable(
                new Table({
                    name: "warehousemaster",
                    columns: [
                        {
                            name: "id",
                            type: "varchar",
                            length: "36",
                            isPrimary: true,
                        },
                        {
                            name: "warehousename",
                            type: "varchar",
                            length: "150",
                            isNullable: false,
                        },
                        {
                            name: "address",
                            type: "varchar",
                            length: "255",
                            isNullable: true,
                        },
                        {
                            name: "capacity",
                            type: "int",
                            isNullable: false,
                            default: 0,
                            comment: "Total capacity of warehouse",
                        },
                        {
                            name: "usedCapacity",
                            type: "int",
                            isNullable: false,
                            default: 0,
                            comment: "Current used capacity (items stored)",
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
                }),
                true
            );
            Logger.log("warehousemaster Table Created Successfully");
        }
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
