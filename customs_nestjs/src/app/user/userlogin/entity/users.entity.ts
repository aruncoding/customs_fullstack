import {
  Entity,
  PrimaryColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Generated,
  BeforeInsert,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { v4 as uuid } from 'uuid';
import { RolemasterEntity } from 'src/app/master/rolemaster/entity/rolemaster.entity';
import { PortmasterEntity } from 'src/app/master/portmaster/entities/portmaster.entity';
import { WarehousemasterEntity } from 'src/app/warehousemanagement/warehousemaster/entities/warehousemaster.entity';
@Entity('users')
export class UsersEntity {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id: string;

  @Column({ type: 'varchar', length: 150, nullable: true })
  personalEmail: string | null;

  @Column({ type: 'varchar', length: 150, nullable: true })
  officialEmail: string | null;

  @Column({ type: 'text' })
  hashedPassword: string;

  // ⚠️ You probably should remove plain password
  @Column({ type: 'text', nullable: true })
  password: string | null;

  @Column({ type: 'varchar', nullable: true })
  token: string | null;

  @Column({ type: 'varchar', length: 200, nullable: true })
  title: string | null;

  @Column({ type: 'varchar', length: 200, nullable: true })
  firstName: string | null;

  @Column({ type: 'varchar', length: 200, nullable: true })
  middleName: string | null;

  @Column({ type: 'varchar', length: 200, nullable: true })
  lastName: string | null;

  @Column({ type: 'varchar', length: 10, nullable: true })
  gender: string | null;

  @Column({ type: 'date', nullable: true })
  dateOfBirth: Date | null;

  // Use string instead of number for phone
  @Column({ type: 'varchar', length: 20, nullable: true })
  contactNumber: string | null;

  @Column({ type: 'int' })
  @Generated('increment')
  orderBy: number;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @Column({ type: 'boolean', default: false })
  isDeleted: boolean;

  @CreateDateColumn({ type: 'datetime' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'datetime' })
  updatedAt: Date;

  // Relations
  @ManyToOne(() => RolemasterEntity, (role) => role.users)
  @JoinColumn({ name: 'roleId' })
  role: RolemasterEntity;

  @Column({ type: 'varchar', length: 70, nullable: true })
  roleId: string | null;

  @ManyToOne(() => PortmasterEntity, (port) => port.users)
  @JoinColumn({ name: 'portId' })
  port: PortmasterEntity;

  @Column({ type: 'varchar', length: 36, nullable: true })
  portId: string | null;

  @Column({ type: 'varchar', length: 36, nullable: true })
  warehouseId: string | null;

  @ManyToOne(() => WarehousemasterEntity, (warehouse) => warehouse.rows, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'warehouseId' }) // migration column ka exact naam
  warehouse: WarehousemasterEntity;

  // Self relation (user who created this user)
  @ManyToOne(() => UsersEntity, (user) => user.children, {
    nullable: true,
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UsersEntity;

  @Column({ type: 'varchar', length: 70, nullable: true })
  createdBy: string | null;

  @OneToMany(() => UsersEntity, (user) => user.createdByUser)
  children: UsersEntity[];

  @BeforeInsert()
  generateId() {
    if (!this.id) {
      this.id = uuid();
    }
  }
}
