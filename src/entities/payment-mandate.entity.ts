import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { ClientProfile } from './client-profile.entity';
import { Payment } from './payment.entity';

export enum MandateStatus {
  PENDING = 'PENDING',
  AUTHORIZED = 'AUTHORIZED',
  EXPIRED = 'EXPIRED',
  REVOKED = 'REVOKED',
}

@Entity({ name: 'payment_mandates', schema: 'public' })
export class PaymentMandate {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'client_profile_id' })
  clientProfileId: number;

  @Column({ name: 'sofom_wallet_destination_id', type: 'varchar', length: 255 })
  sofomWalletDestinationId: string;

  @Column({ name: 'op_grant_id', type: 'varchar', length: 255, nullable: true })
  opGrantId: string | null;

  @Column({
    type: 'enum',
    enum: MandateStatus,
    default: MandateStatus.PENDING,
  })
  status: MandateStatus;

  @Column({ name: 'authorized_at', type: 'timestamptz', nullable: true })
  authorizedAt: Date | null;

  @Column({ name: 'expires_at', type: 'timestamptz', nullable: true })
  expiresAt: Date | null;

  @ManyToOne(() => ClientProfile)
  @JoinColumn({ name: 'client_profile_id' })
  clientProfile: ClientProfile;

  @OneToMany(() => Payment, (payment) => payment.mandate)
  payments: Payment[];
}

