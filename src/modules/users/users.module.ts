import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { User, Role, ClientProfile, StaffProfile } from '../../entities';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, Role, ClientProfile, StaffProfile]),
  ],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}

