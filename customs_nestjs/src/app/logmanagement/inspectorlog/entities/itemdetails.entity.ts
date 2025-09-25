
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
import { NewLogsEntity } from './logs.entity';
import { UsersEntity } from 'src/app/user/userlogin/entity/users.entity';
import { ReasonmasterEntity } from 'src/app/master/reasonmaster/entities/reasonmaster.entity';
import { VendormasterEntity } from 'src/app/master/vendormaster/entities/vendormaster.entity';
import { ItemtypemasterEntity } from 'src/app/master/itemtypemaster/entities/itemtypemaster.entity';
import { ItemAttachmentEntity } from './itemattachment.entity';
import { WarehousemasterEntity } from 'src/app/warehousemanagement/warehousemaster/entities/warehousemaster.entity';
import { RowMasterEntity } from 'src/app/warehousemanagement/warehousemaster/entities/rowmaster.entity';
import { ShelfmasterEntity } from 'src/app/warehousemanagement/warehousemaster/entities/shelf.entity';
import { SectionmasterEntity } from 'src/app/warehousemanagement/warehousemaster/entities/section.entity';
@Entity('items')
export class ItemsEntity {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id: string;

  @Column({ type: 'varchar', length: 36, nullable: false })
  logId: string;

  @Column({ type: 'varchar', length: 36, nullable: true,default: null })
  reasonId: string;

  @Column({ type: 'varchar', length: 36, nullable: true,default: null })
  vendorId: string;

  @Column({ type: 'varchar', length: 36, nullable: true,default: null })
  itemTypeId: string;

  @Column({ type: 'varchar', length: 255, nullable: true,default: null })
  itemDescription: string;

  @Column({ type: 'int', nullable: true })
  quantity: number;

  @Column({ type: 'bigint', nullable: true, default: null, })
  capacity: number | null;

  @Column({ type: 'varchar', length: 100, nullable: false })
  itemRefTag: string;

  @Column({ type: 'boolean',nullable: true, default: false })
  storeVerify: boolean;

  @CreateDateColumn({ name: 'createdAt', type: 'datetime' })
  createdAt: Date;

  @Column({ type: 'int' })
  @Generated('increment')
  orderBy: number;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @Column({ type: 'boolean', default: false })
  allCheck: boolean;

  @Column({ type: 'boolean', default: false })
  isDeleted: boolean;

  @UpdateDateColumn({ name: 'updatedAt', type: 'datetime' })
  updatedAt: Date;

  @Column({ type: 'varchar', length: 70, nullable: true, default: null })
  createdBy: string | null;

  @Column({ type: 'varchar', length: 70, nullable: true, default: null })
  inspectorAttachmentId: string | null;

  @Column({ type: 'varchar', length: 70, nullable: true, default: null })
  storekeeperAttachmentId: string | null;

  @Column({ type: 'varchar', length: 70, nullable: true, default: null })
  updatedBy: string | null;

  @Column({ type: 'varchar', length: 70, nullable: true, default: null })
  warehouseId: string | null;

  @Column({ type: 'varchar', length: 70, nullable: true, default: null })
  rowId: string | null;

  @Column({ type: 'varchar', length: 70, nullable: true, default: null })
  shelfId: string | null;

  @Column({ type: 'varchar', length: 70, nullable: true, default: null })
  sectionId: string | null;

  // 🔹 Relations
  @ManyToOne(() => NewLogsEntity, (log) => log.items, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'logId' })
  log: NewLogsEntity;

  @ManyToOne(() => UsersEntity, { nullable: true, onDelete: 'SET NULL', onUpdate: 'CASCADE' })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UsersEntity;

  @ManyToOne(() => UsersEntity, { nullable: true, onDelete: 'SET NULL', onUpdate: 'CASCADE' })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UsersEntity;

  @ManyToOne(() => ReasonmasterEntity, { nullable: true, onDelete: 'SET NULL', onUpdate: 'CASCADE' })
  @JoinColumn({ name: 'reasonId' })
  reasonIds: ReasonmasterEntity;

  @ManyToOne(() => VendormasterEntity, { nullable: true, onDelete: 'SET NULL', onUpdate: 'CASCADE' })
  @JoinColumn({ name: 'vendorId' })
  vendorIds: VendormasterEntity;

  @ManyToOne(() => ItemtypemasterEntity, { nullable: true, onDelete: 'SET NULL', onUpdate: 'CASCADE' })
  @JoinColumn({ name: 'itemTypeId' })
  itemTypeIds: ItemtypemasterEntity;


  @ManyToOne(() => ItemAttachmentEntity, { nullable: true, onDelete: 'SET NULL', onUpdate: 'CASCADE' })
  @JoinColumn({ name: 'inspectorAttachmentId' })
  inspectorAttachmentIds: ItemAttachmentEntity;


  @ManyToOne(() => ItemAttachmentEntity, { nullable: true, onDelete: 'SET NULL', onUpdate: 'CASCADE' })
  @JoinColumn({ name: 'storekeeperAttachmentId' })
  storekeeperAttachmentIds: ItemAttachmentEntity;

  @ManyToOne(() => WarehousemasterEntity, { nullable: true, onDelete: 'SET NULL', onUpdate: 'CASCADE' })
  @JoinColumn({ name: 'warehouseId' })
  warehouseIds: WarehousemasterEntity;

  @ManyToOne(() => RowMasterEntity, { nullable: true, onDelete: 'SET NULL', onUpdate: 'CASCADE' })
  @JoinColumn({ name: 'rowId' })
  rowIds: RowMasterEntity;

  @ManyToOne(() => ShelfmasterEntity, { nullable: true, onDelete: 'SET NULL', onUpdate: 'CASCADE' })
  @JoinColumn({ name: 'shelfId' })
  shelfIds: ShelfmasterEntity;

  @ManyToOne(() => SectionmasterEntity, { nullable: true, onDelete: 'SET NULL', onUpdate: 'CASCADE' })
  @JoinColumn({ name: 'sectionId' })
  sectionIds: SectionmasterEntity;

  @BeforeInsert()
  generateId() {
    if (!this.id) {
      this.id = uuid();
    }
  }
}
