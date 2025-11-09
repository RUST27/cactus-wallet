import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Loan } from './loan.entity';
import { Payment } from './payment.entity';

export enum PaymentStatus {
  PENDING = 'PENDING',
  PAID = 'PAID',
  OVERDUE = 'OVERDUE',
  CANCELLED = 'CANCELLED',
}

@Entity({ name: 'loan_schedule', schema: 'public' })
export class LoanSchedule {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'loan_id' })
  loanId: number;

  @Column({ name: 'payment_number', type: 'integer' })
  paymentNumber: number;

  @Column({ name: 'due_date', type: 'date' })
  dueDate: Date;

  @Column({ name: 'capital_amount', type: 'numeric', precision: 10, scale: 2 })
  capitalAmount: number;

  @Column({ name: 'interest_amount', type: 'numeric', precision: 10, scale: 2 })
  interestAmount: number;

  @Column({ name: 'total_amount', type: 'numeric', precision: 10, scale: 2 })
  totalAmount: number;

  @Column({
    type: 'enum',
    enum: PaymentStatus,
    default: PaymentStatus.PENDING,
  })
  status: PaymentStatus;

  @ManyToOne(() => Loan, (loan) => loan.schedules)
  @JoinColumn({ name: 'loan_id' })
  loan: Loan;

  @OneToMany(() => Payment, (payment) => payment.loanSchedule)
  payments: Payment[];
}

