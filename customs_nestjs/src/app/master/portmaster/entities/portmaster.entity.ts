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
import { UsersEntity } from 'src/app/user/userlogin/entity/users.entity';

@Entity('portmaster')
export class PortmasterEntity {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id: string;

  @Column({ type: 'varchar', length: 250, nullable: true, default: null })
  portName: string;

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

  @OneToMany(() => UsersEntity, (user) => user.port)
  users: UsersEntity[];

  @BeforeInsert()
  generateId() {
    if (!this.id) {
      this.id = uuid();
    }
  }
}
