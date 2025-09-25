 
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
import { ItemsEntity } from './itemdetails.entity';
import { PortmasterEntity } from 'src/app/master/portmaster/entities/portmaster.entity';

export enum ApprovalStatus {
  PENDING = 'Pending',
  APPROVED = 'Approved',
  DECLINED = 'Declined',
}

@Entity('newlogs')
export class NewLogsEntity {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id: string;

  @Column({ type: 'varchar', length: 70, nullable: false })
  userId: string;

  @Column({ type: 'varchar', length: 50, nullable: false })
  date: string;

  @Column({ type: 'varchar', length: 200, nullable: false })
  name: string;

  @Column({ type: 'varchar', length: 100, nullable: false })
  nationality: string;

  @Column({ type: 'varchar', length: 200, nullable: true, default: null })
  storeId: string | null;

  @Column({ type: 'varchar', length: 200, nullable: true, default: null })
  portId: string | null;

  @Column({ type: 'varchar', length: 15, nullable: true, default: null })
  phoneNumber: string;

  @Column({ type: 'longtext', nullable: true, default: null })
  attachment: string | null;

  @Column({ type: 'longtext', nullable: true, default: null })
  attachmentName: string | null;

  @Column({ type: 'longtext', nullable: true, default: null })
  reason: string | null;

  @Column({ type: 'varchar', length: 100, nullable: false })
  logRefNo: string;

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

  @Column({
    type: 'enum',
    enum: ApprovalStatus,
    default: ApprovalStatus.PENDING,
  })
  Storestatus: ApprovalStatus;

  @Column({
    type: 'enum',
    enum: ApprovalStatus,
    default: ApprovalStatus.PENDING,
  })
  HeadSectionstatus: ApprovalStatus;

  // 🔹 Relations
  @ManyToOne(() => UsersEntity, { nullable: true, onDelete: 'SET NULL', onUpdate: 'CASCADE' })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UsersEntity;

  @ManyToOne(() => PortmasterEntity, { nullable: true, onDelete: 'SET NULL', onUpdate: 'CASCADE' })
  @JoinColumn({ name: 'portId' })
  port: PortmasterEntity;

  @ManyToOne(() => PortmasterEntity, { nullable: true, onDelete: 'SET NULL', onUpdate: 'CASCADE' })
  @JoinColumn({ name: 'storeId' })
  store: PortmasterEntity;

  @OneToMany(() => ItemsEntity, (item) => item.log)
  items: ItemsEntity[];

  @BeforeInsert()
  generateId() {
    if (!this.id) {
      this.id = uuid();
    }
  }
}
