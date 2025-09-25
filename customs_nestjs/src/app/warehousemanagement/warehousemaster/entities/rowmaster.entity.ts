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
import { WarehousemasterEntity } from './warehousemaster.entity';
import { ShelfmasterEntity } from './shelf.entity';

@Entity('rowmaster')
export class RowMasterEntity {
    @PrimaryColumn({ type: 'varchar', length: 36 })
    id: string;

    @Column({ type: 'varchar', length: 100 })
    rowname: string;

    @Column({ type: 'varchar', length: 36 })
    warehouseId: string;

    @Column({ type: 'int', default: 0 })
    capacity: number;

    @Column({ type: 'int', default: 0 })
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

    // Relation with Warehouse
    @ManyToOne(() => WarehousemasterEntity, (warehouse) => warehouse.rows, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
    })
    @JoinColumn({ name: 'warehouseId' })
    warehouse: WarehousemasterEntity;

    @OneToMany(() => ShelfmasterEntity, (shelf) => shelf.row)
    shelves: ShelfmasterEntity[];

    @BeforeInsert()
    generateId() {
        if (!this.id) {
            this.id = uuid();
        }
    }
}