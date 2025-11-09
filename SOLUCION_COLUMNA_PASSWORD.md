# Solución: Error "column User.password_hash does not exist"

## 🔍 Problema

El error indica que la columna `password_hash` no existe en la tabla `users` de tu base de datos PostgreSQL.

## ✅ Soluciones

### Opción 1: Verificar el nombre real de la columna

Ejecuta este query en tu base de datos para ver las columnas reales:

```sql
SELECT 
    column_name, 
    data_type, 
    character_maximum_length,
    is_nullable
FROM information_schema.columns 
WHERE table_schema = 'public' 
  AND table_name = 'users'
ORDER BY ordinal_position;
```

### Opción 2: Si la columna se llama diferente

Si la columna se llama `password` en lugar de `password_hash`, actualiza la entidad:

**En `src/entities/user.entity.ts`:**
```typescript
@Column({ 
  name: 'password',  // Cambia esto al nombre real de la columna
  type: 'varchar', 
  length: 255,
})
passwordHash: string;
```

### Opción 3: Crear la columna si no existe

Si la columna no existe, créala con este SQL:

```sql
ALTER TABLE public.users 
ADD COLUMN IF NOT EXISTS password_hash VARCHAR(255);
```

### Opción 4: Si la tabla users no existe

Si la tabla completa no existe, créala:

```sql
CREATE TABLE IF NOT EXISTS public.users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    is_active BOOLEAN DEFAULT true,
    last_login TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);
```

## 🔧 Verificación Rápida

1. Conéctate a tu base de datos:
   ```bash
   psql -h 159.65.43.242 -U admin -d cactus
   ```

2. Verifica la estructura:
   ```sql
   \d users
   ```

3. Si la columna no existe, créala:
   ```sql
   ALTER TABLE users ADD COLUMN password_hash VARCHAR(255);
   ```

## 📝 Nota

Según tu diagrama de clases, la columna debería llamarse `password_hash`, pero parece que en tu base de datos real tiene un nombre diferente o no existe. Verifica primero con el query de la Opción 1.

