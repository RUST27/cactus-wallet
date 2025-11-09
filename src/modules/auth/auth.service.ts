import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.usersService.findByEmail(email);

    if (!user) {
      return null;
    }

    // Si el usuario no tiene passwordHash, no puede autenticarse
    if (!user.passwordHash) {
      return null;
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

    if (!isPasswordValid) {
      return null;
    }

    if (!user.isActive) {
      throw new UnauthorizedException('Usuario inactivo');
    }

    await this.usersService.updateLastLogin(user.id);

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { passwordHash, ...result } = user;
    return result;
  }

  async login(loginDto: LoginDto) {
    const user = await this.validateUser(loginDto.email, loginDto.password);

    if (!user) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    // Incluir toda la información del usuario en el payload del token
    const payload = {
      sub: user.id,
      email: user.email,
      nombre: user.clientProfile?.nombre || null,
      apellidoPaterno: user.clientProfile?.apellidoPaterno || null,
      apellidoMaterno: user.clientProfile?.apellidoMaterno || null,
      roles: user.roles?.map((role) => role.name) || [],
      isActive: user.isActive,
    };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  async register(registerDto: RegisterDto) {
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(registerDto.password, saltRounds);

    const user = await this.usersService.createClient(
      registerDto.email,
      passwordHash,
      {
        nombre: registerDto.nombre,
        apellidoPaterno: registerDto.apellidoPaterno,
        apellidoMaterno: registerDto.apellidoMaterno,
        curp: registerDto.curp,
        rfc: registerDto.rfc,
        telefono: registerDto.telefono,
      },
    );

    // Incluir toda la información del usuario en el payload del token
    const payload = {
      sub: user.id,
      email: user.email,
      nombre: user.clientProfile?.nombre || null,
      apellidoPaterno: user.clientProfile?.apellidoPaterno || null,
      apellidoMaterno: user.clientProfile?.apellidoMaterno || null,
      roles: user.roles?.map((role) => role.name) || [],
      isActive: user.isActive,
    };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}

