import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { Loan } from './loan.entity';
import { ClientProfile } from './client-profile.entity';

export enum DisbursementStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED',
}

@Entity({ name: 'disbursements', schema: 'public' })
export class Disbursement {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'loan_id' })
  loanId: number;

  @Column({ name: 'client_profile_id' })
  clientProfileId: number;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  amount: number;

  @CreateDateColumn({ name: 'requested_at', type: 'timestamptz' })
  requestedAt: Date;

  @Column({ name: 'completed_at', type: 'timestamptz', nullable: true })
  completedAt: Date | null;

  @Column({
    type: 'enum',
    enum: DisbursementStatus,
    default: DisbursementStatus.PENDING,
  })
  status: DisbursementStatus;

  @Column({ name: 'op_outgoing_payment_id', type: 'varchar', length: 255, nullable: true })
  opOutgoingPaymentId: string | null;

  @Column({ name: 'op_incoming_payment_url', type: 'varchar', length: 255, nullable: true })
  opIncomingPaymentUrl: string | null;

  @Column({ name: 'error_message', type: 'text', nullable: true })
  errorMessage: string | null;

  @ManyToOne(() => Loan, (loan) => loan.disbursements)
  @JoinColumn({ name: 'loan_id' })
  loan: Loan;

  @ManyToOne(() => ClientProfile)
  @JoinColumn({ name: 'client_profile_id' })
  clientProfile: ClientProfile;
}

