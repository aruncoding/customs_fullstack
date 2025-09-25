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
import { SectionmasterEntity } from './section.entity';
@Entity('shelfmaster')
export class ShelfmasterEntity {
    @PrimaryColumn({ type: 'varchar', length: 36 })
    id: string;

    @Column({ type: 'varchar', length: 100 })
    shelfname: string;

    @Column({ type: 'varchar', length: 36 })
    rowId: string;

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

    // Relation with Row
    @ManyToOne(() => RowMasterEntity, (row) => row.shelves, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
    })
    @JoinColumn({ name: 'rowId' })
    row: RowMasterEntity;

    @OneToMany(() => SectionmasterEntity, (section) => section.shelf)
    sections: SectionmasterEntity[];

    @BeforeInsert()
  generateId() {
    if (!this.id) {
      this.id = uuid();
    }
  }
}