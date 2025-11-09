import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Group } from './group.entity';
import { ClientProfile } from './client-profile.entity';

export enum GroupRole {
  LEADER = 'LEADER',
  MEMBER = 'MEMBER',
}

@Entity({ name: 'group_members', schema: 'public' })
export class GroupMember {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'group_id' })
  groupId: number;

  @Column({ name: 'client_profile_id' })
  clientProfileId: number;

  @Column({
    name: 'role_in_group',
    type: 'enum',
    enum: GroupRole,
    default: GroupRole.MEMBER,
  })
  roleInGroup: GroupRole;

  @ManyToOne(() => Group, (group) => group.members)
  @JoinColumn({ name: 'group_id' })
  group: Group;

  @ManyToOne(() => ClientProfile)
  @JoinColumn({ name: 'client_profile_id' })
  clientProfile: ClientProfile;
}

