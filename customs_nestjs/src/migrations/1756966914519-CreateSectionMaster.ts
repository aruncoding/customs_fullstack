import { Logger } from "@nestjs/common";
import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateSectionMaster1756966914519 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        if (!(await queryRunner.hasTable("sectionmaster"))) {
            await queryRunner.createTable(
                new Table({
                    name: "sectionmaster",
                    columns: [
                        {
                            name: "id",
                            type: "varchar",
                            length: "36",
                            isPrimary: true,
                        },
                        {
                            name: "sectionname",
                            type: "varchar",
                            length: "100",
                            isNullable: false,
                        },
                        {
                            name: "shelfId",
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
                            columnNames: ["shelfId"],
                            referencedTableName: "shelfmaster",
                            referencedColumnNames: ["id"],
                            onDelete: "CASCADE",
                            onUpdate: "CASCADE",
                        },
                    ],
                }),
                true
            );
            Logger.log("sectionmaster Table Created Successfully");
        }
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
