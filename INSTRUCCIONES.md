# Instrucciones de Instalación y Configuración - Cactus Wallet

## 📋 Requisitos Previos

- Node.js (v18 o superior)
- npm o yarn
- PostgreSQL (acceso a la base de datos remota)

## 🚀 Instalación

### 1. Instalar Dependencias

```bash
npm install
```

### 2. Configurar Variables de Entorno

El archivo `.env` ya está creado con las credenciales de la base de datos. Si necesitas modificarlo, edita el archivo `.env`:

```env
DB_HOST=159.65.43.242
DB_PORT=5432
DB_USERNAME=admin
DB_PASSWORD=mypassword
DB_DATABASE=cactus
DB_SCHEMA=public
DB_SYNCHRONIZE=false
DB_SSL=false

JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-chars
JWT_EXPIRES_IN=7d

NODE_ENV=development
PORT=3000
```

**⚠️ IMPORTANTE:** 
- Cambia el `JWT_SECRET` por una clave segura en producción
- El archivo `.env` está en `.gitignore` y no se subirá al repositorio

### 3. Compilar el Proyecto

```bash
npm run build
```

### 4. Ejecutar la Aplicación

**Modo desarrollo (con hot-reload):**
```bash
npm run start:dev
```

**Modo producción:**
```bash
npm run start:prod
```

La aplicación estará disponible en: `http://localhost:3000`

## 📚 Documentación de la API

Una vez que la aplicación esté corriendo, puedes acceder a la documentación Swagger en:

```
http://localhost:3000/api
```

## 🔐 Endpoints de Autenticación

### Registrar Usuario

```http
POST /auth/register
Content-Type: application/json

{
  "email": "usuario@example.com",
  "password": "password123",
  "nombre": "Juan",
  "apellidoPaterno": "Pérez",
  "apellidoMaterno": "García",
  "curp": "PEGJ850101HDFRRN01",
  "rfc": "PEGJ850101ABC",
  "telefono": "5551234567"
}
```

**Respuesta exitosa (201):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "usuario@example.com",
    "nombre": "Juan",
    "apellidoPaterno": "Pérez",
    "roles": ["CLIENT"]
  }
}
```

### Iniciar Sesión

```http
POST /auth/login
Content-Type: application/json

{
  "email": "usuario@example.com",
  "password": "password123"
}
```

**Respuesta exitosa (200):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "usuario@example.com",
    "nombre": "Juan",
    "apellidoPaterno": "Pérez",
    "roles": ["CLIENT"]
  }
}
```

### Usar el Token JWT

Para acceder a endpoints protegidos, incluye el token en el header:

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## 🗄️ Estructura de la Base de Datos

El proyecto está conectado a una base de datos PostgreSQL con las siguientes tablas principales:

- `users` - Usuarios del sistema
- `roles` - Roles de usuario
- `client_profiles` - Perfiles de clientes
- `staff_profiles` - Perfiles de personal
- `groups` - Grupos
- `group_members` - Miembros de grupos
- `loans` - Préstamos
- `loan_schedule` - Calendario de pagos
- `payments` - Pagos
- `payment_mandates` - Mandatos de pago
- `disbursements` - Desembolsos

## 🛠️ Scripts Disponibles

- `npm run build` - Compilar el proyecto
- `npm run start` - Iniciar en modo producción
- `npm run start:dev` - Iniciar en modo desarrollo (con hot-reload)
- `npm run start:debug` - Iniciar en modo debug
- `npm run lint` - Ejecutar linter
- `npm run format` - Formatear código con Prettier
- `npm test` - Ejecutar tests unitarios
- `npm run test:e2e` - Ejecutar tests end-to-end
- `npm run test:cov` - Ejecutar tests con cobertura

## 🔒 Seguridad

- Las contraseñas se hashean con bcrypt (10 salt rounds)
- Los tokens JWT expiran después de 7 días (configurable)
- Validación de entrada con `class-validator`
- CORS habilitado para desarrollo

## 📝 Notas Importantes

1. **Base de Datos:** Asegúrate de que la base de datos PostgreSQL esté accesible desde tu ubicación
2. **Synchronize:** Está deshabilitado por defecto. No se modificarán las tablas automáticamente
3. **JWT Secret:** Cambia el `JWT_SECRET` en producción por una clave segura y única
4. **SSL:** Si la conexión requiere SSL, cambia `DB_SSL=true` en el `.env`

## 🐛 Solución de Problemas

### Error de conexión a la base de datos

- Verifica que las credenciales en `.env` sean correctas
- Asegúrate de que el servidor PostgreSQL esté accesible
- Verifica que el firewall permita la conexión

### Error de dependencias

```bash
rm -rf node_modules package-lock.json
npm install
```

### Error de compilación TypeScript

```bash
npm run build
```

Verifica que no haya errores de tipos en la consola.

## 📞 Soporte

Para más información, consulta la documentación de NestJS: https://docs.nestjs.com

