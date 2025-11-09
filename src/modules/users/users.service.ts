import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, Role, ClientProfile } from '../../entities';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Role)
    private rolesRepository: Repository<Role>,
    @InjectRepository(ClientProfile)
    private clientProfilesRepository: Repository<ClientProfile>,
  ) {}

  async findByEmail(email: string): Promise<User | null> {
    try {
      return await this.usersRepository.findOne({
        where: { email },
        relations: ['roles', 'clientProfile', 'staffProfile'],
        select: ['id', 'email', 'passwordHash', 'isActive', 'lastLogin', 'createdAt'],
      });
    } catch (error) {
      // Si falla por passwordHash, intentar sin ese campo
      if (error.message?.includes('password_hash')) {
        const user = await this.usersRepository.findOne({
          where: { email },
          relations: ['roles', 'clientProfile', 'staffProfile'],
          select: ['id', 'email', 'isActive', 'lastLogin', 'createdAt'],
        });
        // Si el usuario existe pero no tiene passwordHash, asignar null
        if (user) {
          (user as any).passwordHash = null;
        }
        return user;
      }
      throw error;
    }
  }

  async findById(id: number): Promise<User | null> {
    try {
      return await this.usersRepository.findOne({
        where: { id },
        relations: ['roles', 'clientProfile', 'staffProfile'],
        select: ['id', 'email', 'passwordHash', 'isActive', 'lastLogin', 'createdAt'],
      });
    } catch (error) {
      // Si falla por passwordHash, intentar sin ese campo
      if (error.message?.includes('password_hash')) {
        const user = await this.usersRepository.findOne({
          where: { id },
          relations: ['roles', 'clientProfile', 'staffProfile'],
          select: ['id', 'email', 'isActive', 'lastLogin', 'createdAt'],
        });
        // Si el usuario existe pero no tiene passwordHash, asignar null
        if (user) {
          (user as any).passwordHash = null;
        }
        return user;
      }
      throw error;
    }
  }

  async createClient(
    email: string,
    passwordHash: string,
    profileData: {
      nombre: string;
      apellidoPaterno: string;
      apellidoMaterno?: string;
      curp: string;
      rfc?: string;
      telefono?: string;
    },
  ): Promise<User> {
    // Verificar si el email ya existe (sin incluir password_hash)
    const existingUser = await this.usersRepository.findOne({
      where: { email },
      select: ['id', 'email'], // Solo seleccionar campos que existen
    });

    if (existingUser) {
      throw new ConflictException('El email ya está registrado');
    }

    // Verificar si el CURP ya existe
    const existingProfile = await this.clientProfilesRepository.findOne({
      where: { curp: profileData.curp },
    });

    if (existingProfile) {
      throw new ConflictException('El CURP ya está registrado');
    }

    // Obtener o crear el rol CLIENT
    let clientRole: Role | null = null;
    try {
      clientRole = await this.rolesRepository.findOne({
        where: { name: 'CLIENT' },
      });
    } catch (error: any) {
      // Si falla porque la columna name no existe, intentar crear el rol de otra forma
      if (error?.message?.includes('name') || error?.code === '42703') {
        console.error('Error: La columna "name" no existe en la tabla roles.');
        console.error('Ejecuta: ALTER TABLE public.roles ADD COLUMN IF NOT EXISTS name VARCHAR(50) UNIQUE;');
        throw new Error(
          'La columna "name" no existe en la tabla roles. ' +
          'Ejecuta: ALTER TABLE public.roles ADD COLUMN IF NOT EXISTS name VARCHAR(50) UNIQUE;'
        );
      }
      throw error;
    }

    if (!clientRole) {
      try {
        clientRole = this.rolesRepository.create({ name: 'CLIENT' });
        await this.rolesRepository.save(clientRole);
      } catch (error: any) {
        if (error?.message?.includes('name') || error?.code === '42703') {
          throw new Error(
            'La columna "name" no existe en la tabla roles. ' +
            'Ejecuta: ALTER TABLE public.roles ADD COLUMN IF NOT EXISTS name VARCHAR(50) UNIQUE;'
          );
        }
        throw error;
      }
    }

    // Crear el usuario
    let savedUser: User;
    try {
      const user = this.usersRepository.create({
        email,
        passwordHash,
        isActive: true,
        roles: [clientRole],
      });

      savedUser = await this.usersRepository.save(user);
    } catch (error: any) {
      // Si falla porque password_hash no existe, lanzar error más claro
      if (error?.message?.includes('password_hash') || error?.code === '42703') {
        throw new Error(
          'La columna password_hash no existe en la base de datos. ' +
          'Ejecuta: ALTER TABLE public.users ADD COLUMN password_hash VARCHAR(255);'
        );
      }
      throw error;
    }

    // Crear el perfil de cliente
    const clientProfile = this.clientProfilesRepository.create({
      userId: savedUser.id,
      ...profileData,
    });

    await this.clientProfilesRepository.save(clientProfile);

    // Retornar el usuario con todas las relaciones
    const userWithRelations = await this.findById(savedUser.id);

    if (!userWithRelations) {
      throw new NotFoundException('Error al recuperar el usuario creado');
    }

    return userWithRelations;
  }

  async updateLastLogin(userId: number): Promise<void> {
    await this.usersRepository.update(userId, {
      lastLogin: new Date(),
    });
  }
}

