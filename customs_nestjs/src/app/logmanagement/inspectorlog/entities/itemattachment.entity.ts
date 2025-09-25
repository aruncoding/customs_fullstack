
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
import { UsersEntity } from 'src/app/user/userlogin/entity/users.entity';

@Entity('itemattachment')
export class ItemAttachmentEntity {
    @PrimaryColumn({ type: 'varchar', length: 36 })
    id: string;

    @Column({type: 'bigint',nullable: true, default: null,})
    itemIndex: string | null;

    @Column({ type: 'longtext', nullable: true, default: null })
    attachmentName: string | null;

    @Column({ type: 'longtext', nullable: true, default: null })
    attachmentPath: string | null;

    @Column({ type: 'varchar', length: 100, nullable: true, default: null })
    roleType: string | null;


    @Column({ type: 'int' })
    @Generated('increment')
    orderBy: number;

    @Column({ type: 'boolean', default: true })
    isActive: boolean;

    @Column({ type: 'boolean', default: false })
    isDeleted: boolean;

    @CreateDateColumn({ name: 'createdAt', type: 'datetime' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updatedAt', type: 'datetime' })
    updatedAt: Date;

    @Column({ type: 'varchar', length: 70, nullable: true, default: null })
    createdBy: string | null;

    // 🔹 Relations
    @ManyToOne(() => UsersEntity, { nullable: true, onDelete: 'SET NULL', onUpdate: 'CASCADE' })
    @JoinColumn({ name: 'createdBy' })
    createdByUser: UsersEntity;

    @BeforeInsert()
    generateId() {
        if (!this.id) {
            this.id = uuid();
        }
    }
}