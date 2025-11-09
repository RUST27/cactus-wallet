import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './common/filters/http-exception.filter';
import * as os from 'os';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Filtro global de excepciones para ver errores detallados
  app.useGlobalFilters(new AllExceptionsFilter());

  // Habilitar CORS - Permitir acceso desde cualquier origen
  app.enableCors({
    origin: true, // Permite cualquier origen
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  });

  // Validación global de DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Configuración de Swagger
  const config = new DocumentBuilder()
    .setTitle('Cactus Wallet API')
    .setDescription('API para el sistema de billetera Cactus')
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter JWT token',
        in: 'header',
      },
      'JWT-auth',
    )
    .addTag('auth', 'Endpoints de autenticación')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const port = process.env.PORT ?? 3000;
  
  // Escuchar en todas las interfaces de red (0.0.0.0)
  await app.listen(port, '0.0.0.0');

  // Obtener la IP local
  const networkInterfaces = os.networkInterfaces();
  const localIPs: string[] = [];
  
  for (const interfaceName in networkInterfaces) {
    const addresses = networkInterfaces[interfaceName];
    if (addresses) {
      for (const address of addresses) {
        // Filtrar solo IPv4 y que no sea loopback
        if (address.family === 'IPv4' && !address.internal) {
          localIPs.push(address.address);
        }
      }
    }
  }

  console.log('\n' + '='.repeat(60));
  console.log('🚀 CACTUS WALLET API - SERVIDOR INICIADO');
  console.log('='.repeat(60));
  console.log(`\n📍 Acceso Local:`);
  console.log(`   http://localhost:${port}`);
  console.log(`   http://127.0.0.1:${port}`);
  
  if (localIPs.length > 0) {
    console.log(`\n🌐 Acceso desde la Red (desde otras máquinas):`);
    localIPs.forEach((ip) => {
      console.log(`   http://${ip}:${port}`);
    });
  }
  
  console.log(`\n📚 Documentación Swagger:`);
  console.log(`   http://localhost:${port}/api`);
  if (localIPs.length > 0) {
    localIPs.forEach((ip) => {
      console.log(`   http://${ip}:${port}/api`);
    });
  }
  
  console.log(`\n🔐 Endpoints de Autenticación:`);
  console.log(`   POST http://localhost:${port}/auth/register`);
  console.log(`   POST http://localhost:${port}/auth/login`);
  
  if (localIPs.length > 0) {
    console.log(`\n   O desde otras máquinas:`);
    localIPs.forEach((ip) => {
      console.log(`   POST http://${ip}:${port}/auth/register`);
      console.log(`   POST http://${ip}:${port}/auth/login`);
    });
  }
  
  console.log('\n' + '='.repeat(60));
  console.log('⚠️  Asegúrate de que el firewall de Windows permita conexiones en el puerto', port);
  console.log('='.repeat(60) + '\n');
}

bootstrap();
