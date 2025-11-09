import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { User } from './user.entity';

@Entity({ name: 'client_profiles', schema: 'public' })
export class ClientProfile {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'user_id', unique: true })
  userId: number;

  @Column({ type: 'varchar', length: 100 })
  nombre: string;

  @Column({ name: 'apellido_paterno', type: 'varchar', length: 100 })
  apellidoPaterno: string;

  @Column({ name: 'apellido_materno', type: 'varchar', length: 100, nullable: true })
  apellidoMaterno: string | null;

  @Column({ type: 'varchar', length: 18, unique: true })
  curp: string;

  @Column({ type: 'varchar', length: 13, unique: true, nullable: true })
  rfc: string | null;

  @Column({ name: 'fecha_nacimiento', type: 'date', nullable: true })
  fechaNacimiento: Date | null;

  @Column({ type: 'varchar', length: 20, nullable: true })
  telefono: string | null;

  @Column({ type: 'varchar', length: 150, nullable: true })
  calle: string | null;

  @Column({ name: 'numero_exterior', type: 'varchar', length: 20, nullable: true })
  numeroExterior: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  colonia: string | null;

  @Column({ name: 'codigo_postal', type: 'varchar', length: 10, nullable: true })
  codigoPostal: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  municipio: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  estado: string | null;

  @Column({ name: 'op_wallet_address', type: 'varchar', length: 255, unique: true, nullable: true })
  opWalletAddress: string | null;

  @OneToOne(() => User, (user) => user.clientProfile)
  @JoinColumn({ name: 'user_id' })
  user: User;
}

