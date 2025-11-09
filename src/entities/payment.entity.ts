import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { LoanSchedule } from './loan-schedule.entity';
import { ClientProfile } from './client-profile.entity';
import { PaymentMandate } from './payment-mandate.entity';

export enum PaymentReceivedStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED',
}

@Entity({ name: 'payments', schema: 'public' })
export class Payment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'loan_schedule_id' })
  loanScheduleId: number;

  @Column({ name: 'client_profile_id' })
  clientProfileId: number;

  @Column({ name: 'amount_paid', type: 'numeric', precision: 10, scale: 2 })
  amountPaid: number;

  @Column({ name: 'paid_at', type: 'timestamptz', nullable: true })
  paidAt: Date | null;

  @Column({
    type: 'enum',
    enum: PaymentReceivedStatus,
    default: PaymentReceivedStatus.PENDING,
  })
  status: PaymentReceivedStatus;

  @Column({ name: 'op_outgoing_payment_id', type: 'varchar', length: 255, nullable: true })
  opOutgoingPaymentId: string | null;

  @Column({ name: 'op_incoming_payment_id', type: 'varchar', length: 255, nullable: true })
  opIncomingPaymentId: string | null;

  @Column({ name: 'mandate_id', nullable: true })
  mandateId: number | null;

  @ManyToOne(() => LoanSchedule, (schedule) => schedule.payments)
  @JoinColumn({ name: 'loan_schedule_id' })
  loanSchedule: LoanSchedule;

  @ManyToOne(() => ClientProfile)
  @JoinColumn({ name: 'client_profile_id' })
  clientProfile: ClientProfile;

  @ManyToOne(() => PaymentMandate, (mandate) => mandate.payments)
  @JoinColumn({ name: 'mandate_id' })
  mandate: PaymentMandate | null;
}

