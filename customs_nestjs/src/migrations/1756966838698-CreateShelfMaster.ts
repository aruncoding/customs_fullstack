import { Logger } from "@nestjs/common";
import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateShelfMaster1756966838698 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        if (!(await queryRunner.hasTable("shelfmaster"))) {
            await queryRunner.createTable(
                new Table({
                    name: "shelfmaster",
                    columns: [
                        {
                            name: "id",
                            type: "varchar",
                            length: "36",
                            isPrimary: true,
                        },
                        {
                            name: "shelfname",
                            type: "varchar",
                            length: "100",
                            isNullable: false,
                        },
                        {
                            name: "rowId",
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
                            columnNames: ["rowId"],
                            referencedTableName: "rowmaster",
                            referencedColumnNames: ["id"],
                            onDelete: "CASCADE",
                            onUpdate: "CASCADE",
                        },
                    ],
                }),
                true
            );
            Logger.log("shelfmaster Table Created Successfully");
        }
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
