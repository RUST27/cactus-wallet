import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
  IsOptional,
  Matches,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty({
    description: 'Email del usuario',
    example: 'usuario@example.com',
  })
  @IsEmail({}, { message: 'El email debe ser válido' })
  @IsNotEmpty({ message: 'El email es requerido' })
  email: string;

  @ApiProperty({
    description: 'Contraseña del usuario',
    example: 'password123',
    minLength: 6,
  })
  @IsString()
  @IsNotEmpty({ message: 'La contraseña es requerida' })
  @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres' })
  password: string;

  @ApiProperty({
    description: 'Nombre del cliente',
    example: 'Juan',
  })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es requerido' })
  nombre: string;

  @ApiProperty({
    description: 'Apellido paterno',
    example: 'Pérez',
  })
  @IsString()
  @IsNotEmpty({ message: 'El apellido paterno es requerido' })
  apellidoPaterno: string;

  @ApiProperty({
    description: 'Apellido materno',
    example: 'García',
    required: false,
  })
  @IsString()
  @IsOptional()
  apellidoMaterno?: string;

  @ApiProperty({
    description: 'CURP del cliente',
    example: 'PEGJ850101HDFRRN01',
  })
  @IsString()
  @IsNotEmpty({ message: 'El CURP es requerido' })
  @Matches(/^[A-Z]{4}\d{6}[HM][A-Z]{5}[0-9A-Z]\d$/, {
    message: 'El formato del CURP no es válido',
  })
  curp: string;

  @ApiProperty({
    description: 'RFC del cliente',
    example: 'PEGJ850101ABC',
    required: false,
  })
  @IsString()
  @IsOptional()
  rfc?: string;

  @ApiProperty({
    description: 'Teléfono del cliente',
    example: '5551234567',
    required: false,
  })
  @IsString()
  @IsOptional()
  telefono?: string;
}

