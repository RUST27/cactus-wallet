import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Group } from './group.entity';
import { LoanSchedule } from './loan-schedule.entity';
import { Disbursement } from './disbursement.entity';

export enum LoanStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED',
  DEFAULTED = 'DEFAULTED',
  CANCELLED = 'CANCELLED',
}

@Entity({ name: 'loans', schema: 'public' })
export class Loan {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'group_id' })
  groupId: number;

  @Column({ name: 'total_amount', type: 'numeric', precision: 12, scale: 2 })
  totalAmount: number;

  @Column({ name: 'individual_amount', type: 'numeric', precision: 12, scale: 2 })
  individualAmount: number;

  @Column({ name: 'interest_rate_annual', type: 'numeric', precision: 5, scale: 2 })
  interestRateAnnual: number;

  @Column({ name: 'weeks_term', type: 'integer' })
  weeksTerm: number;

  @Column({ name: 'approval_date', type: 'date', nullable: true })
  approvalDate: Date | null;

  @Column({ name: 'first_payment_date', type: 'date', nullable: true })
  firstPaymentDate: Date | null;

  @Column({
    type: 'enum',
    enum: LoanStatus,
    default: LoanStatus.PENDING,
  })
  status: LoanStatus;

  @Column({ name: 'sofom_wallet_origin_id', type: 'varchar', length: 255, nullable: true })
  sofomWalletOriginId: string | null;

  @ManyToOne(() => Group, (group) => group.loans)
  @JoinColumn({ name: 'group_id' })
  group: Group;

  @OneToMany(() => LoanSchedule, (schedule) => schedule.loan)
  schedules: LoanSchedule[];

  @OneToMany(() => Disbursement, (disbursement) => disbursement.loan)
  disbursements: Disbursement[];
}

