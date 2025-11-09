import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from 'typeorm';
import { User } from './user.entity';

@Entity({ name: 'roles', schema: 'public' })
export class Role {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'nombre_rol', type: 'varchar', length: 50, unique: true })
  name: string;

  @ManyToMany(() => User, (user) => user.roles)
  users: User[];
}

