import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import {
  User,
  Role,
  ClientProfile,
  StaffProfile,
  Group,
  GroupMember,
  Loan,
  LoanSchedule,
  Payment,
  PaymentMandate,
  Disbursement,
} from '../entities';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST', 'localhost'),
        port: configService.get<number>('DB_PORT', 5432),
        username: configService.get<string>('DB_USERNAME', 'postgres'),
        password: configService.get<string>('DB_PASSWORD', 'postgres'),
        database: configService.get<string>('DB_DATABASE', 'cactus'),
        schema: configService.get<string>('DB_SCHEMA', 'public'),
        entities: [
          User,
          Role,
          ClientProfile,
          StaffProfile,
          Group,
          GroupMember,
          Loan,
          LoanSchedule,
          Payment,
          PaymentMandate,
          Disbursement,
        ],
        synchronize: configService.get<string>('DB_SYNCHRONIZE') === 'true',
        logging: configService.get<string>('NODE_ENV') === 'development',
        ssl: configService.get<string>('DB_SSL') === 'true'
          ? {
              rejectUnauthorized: false,
            }
          : false,
      }),
      inject: [ConfigService],
    }),
  ],
})
export class DatabaseModule {}

