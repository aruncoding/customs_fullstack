import {
    Entity,
    PrimaryColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    Generated,
    BeforeInsert,
    OneToMany,
} from 'typeorm';
import { v4 as uuid } from 'uuid';

@Entity('itemtypemaster')
export class ItemtypemasterEntity {
    @PrimaryColumn({ type: 'varchar', length: 36 })
    id: string;

    @Column({ type: 'varchar', length: 250, nullable: true, default: null })
    itemType: string;

    @Column({ type: 'int', nullable: false })
    @Generated('increment')
    orderBy: number;

    @Column({ type: 'boolean', default: true })
    isActive: boolean;

    @Column({ type: 'boolean', default: false })
    isDeleted: boolean;

    @CreateDateColumn({ name: 'createdAt', nullable: false })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updatedAt', nullable: true })
    updatedAt: Date;

    @BeforeInsert()
    generateId() {
        if (!this.id) {
            this.id = uuid();
        }
    }
}
