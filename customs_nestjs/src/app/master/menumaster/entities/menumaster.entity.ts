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

@Entity('menumaster')
export class MenuMasterEntity {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id: string;

  @Column({ type: 'varchar', length: 200, nullable: true, default: null })
  name: string;

  @Column({ type: 'varchar', length: 255, nullable: true, default: null })
  displayName: string;

  @Column({ type: 'varchar', length: 255, nullable: true, default: null })
  iconName: string;

  @Column({ type: 'varchar', length: 255, nullable: true, default: null })
  route: string;

  @Column({ type: 'varchar', length: 255, nullable: true, default: null })
  backendRoute: string;

  @Column({ type: 'varchar', length: 70, nullable: true, default: null })
  parentMenuId: string;

  @Column({ type: 'varchar', length: 255, nullable: true, default: null })
  moduleCode: string;

  @Column({ type: 'int' })
  @Generated('increment')
  orderBy: number;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @Column({ type: 'boolean', default: false })
  isDeleted: boolean;

  @CreateDateColumn({ name: 'createdAt' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updatedAt' })
  updatedAt: Date;

  // Self-referencing parent menu
  @ManyToOne(() => MenuMasterEntity, (menu) => menu.children, {
    nullable: true,
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'parentMenuId' })
  parent: MenuMasterEntity;

  // Children for self-reference
  @OneToMany(() => MenuMasterEntity, (menu) => menu.parent)
  children: MenuMasterEntity[];

  @BeforeInsert()
  generateId() {
    if (!this.id) {
      this.id = uuid();
    }
  }
}
