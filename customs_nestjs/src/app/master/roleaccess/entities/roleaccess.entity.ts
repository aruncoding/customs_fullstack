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
} from 'typeorm';
import { v4 as uuid } from 'uuid';
import { RolemasterEntity } from '../../rolemaster/entity/rolemaster.entity';
import { MenuMasterEntity } from '../../menumaster/entities/menumaster.entity';

@Entity('roleaccess')
export class RoleaccessEntity {
    @PrimaryColumn({ type: 'varchar', length: 36 })
    id: string;

    @Column({ type: 'varchar', length: 70, nullable: true })
    roleId: string;

    @Column({ type: 'varchar', length: 70, nullable: true })
    menuId: string;

    @Column({ type: 'int' })
    @Generated('increment')
    orderBy: number;

    @Column({ type: 'boolean', default: true })
    isActive: boolean;

    @Column({ type: 'boolean', default: false })
    isDeleted: boolean;

    @CreateDateColumn({ name: 'createdAt', type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updatedAt', type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
    updatedAt: Date;

    // Relations
    @ManyToOne(() => RolemasterEntity)
    @JoinColumn({ name: 'roleId' })
    role: RolemasterEntity;

    @ManyToOne(() => MenuMasterEntity)
    @JoinColumn({ name: 'menuId' })
    menu: MenuMasterEntity;

    @BeforeInsert()
    generateId() {
        if (!this.id) {
            this.id = uuid();
        }
    }
}
