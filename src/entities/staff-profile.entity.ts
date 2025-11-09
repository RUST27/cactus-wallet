import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { User } from './user.entity';

@Entity({ name: 'staff_profiles', schema: 'public' })
export class StaffProfile {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'user_id', unique: true })
  userId: number;

  @Column({ name: 'full_name', type: 'varchar', length: 150 })
  fullName: string;

  @Column({ type: 'varchar', length: 100 })
  position: string;

  @OneToOne(() => User, (user) => user.staffProfile)
  @JoinColumn({ name: 'user_id' })
  user: User;
}

