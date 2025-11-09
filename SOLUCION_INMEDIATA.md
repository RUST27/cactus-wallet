# 🔧 Solución Inmediata: Crear Columna password_hash

## ⚠️ Problema
La columna `password_hash` no existe en la tabla `users` de tu base de datos.

## ✅ Solución Rápida

### Opción 1: Ejecutar SQL directamente

Conéctate a tu base de datos y ejecuta:

```sql
ALTER TABLE public.users 
ADD COLUMN IF NOT EXISTS password_hash VARCHAR(255);
```

### Opción 2: Usar psql desde la terminal

```bash
psql -h 159.65.43.242 -U admin -d cactus -c "ALTER TABLE public.users ADD COLUMN IF NOT EXISTS password_hash VARCHAR(255);"
```

### Opción 3: Si usas un cliente SQL (pgAdmin, DBeaver, etc.)

1. Conéctate a tu base de datos
2. Ejecuta el query:
   ```sql
   ALTER TABLE public.users 
   ADD COLUMN IF NOT EXISTS password_hash VARCHAR(255);
   ```

## 🔍 Verificar que la columna existe

Después de crear la columna, verifica:

```sql
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_schema = 'public' 
  AND table_name = 'users'
  AND column_name LIKE '%password%';
```

Deberías ver `password_hash` en los resultados.

## 📝 Nota

Si la columna tiene otro nombre (por ejemplo, solo `password`), necesitamos actualizar la entidad. Ejecuta primero:

```sql
SELECT column_name 
FROM information_schema.columns 
WHERE table_schema = 'public' AND table_name = 'users';
```

Y comparte los resultados para ajustar el código.

