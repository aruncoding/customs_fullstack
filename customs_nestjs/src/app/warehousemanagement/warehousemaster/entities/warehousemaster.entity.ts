import {
    Entity,
    PrimaryColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    Generated,
    BeforeInsert,
    ManyToOne,
    JoinColumn,
    OneToMany,
} from 'typeorm';
import { v4 as uuid } from 'uuid';
import { RowMasterEntity } from './rowmaster.entity';
import { UsersEntity } from 'src/app/user/userlogin/entity/users.entity';
@Entity('warehousemaster')
export class WarehousemasterEntity {
    @PrimaryColumn({ type: 'varchar', length: 36 })
    id: string;

    @Column({ type: 'varchar', length: 150 })
    warehousename: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    address?: string;

    @Column({ type: 'int', default: 0, comment: 'Total capacity of warehouse' })
    capacity: number;

    @Column({ type: 'int', default: 0, comment: 'Current used capacity (items stored)' })
    usedCapacity: number;

    @Column({ type: 'boolean', default: false })
    isDeleted: boolean;

    @CreateDateColumn({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
    createdAt: Date;

    @UpdateDateColumn({
        type: 'datetime',
        default: () => 'CURRENT_TIMESTAMP',
        onUpdate: 'CURRENT_TIMESTAMP',
    })
    updatedAt: Date;

    @OneToMany(() => RowMasterEntity, (row) => row.warehouse)
    rows: RowMasterEntity[];

    @OneToMany(() => UsersEntity, (user) => user.warehouse)
    users: UsersEntity[];

    @BeforeInsert()
    generateId() {
        if (!this.id) {
            this.id = uuid();
        }
    }
}
