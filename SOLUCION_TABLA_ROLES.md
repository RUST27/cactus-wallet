# Solución: Error "column Role.name does not exist"

## 🔍 Problema

La tabla `roles` existe pero la columna `name` no existe o tiene otro nombre.

## ✅ Solución

### Paso 1: Verificar la estructura real de la tabla roles

Ejecuta este SQL en tu base de datos:

```sql
SELECT 
    column_name, 
    data_type, 
    character_maximum_length,
    is_nullable
FROM information_schema.columns 
WHERE table_schema = 'public' 
  AND table_name = 'roles'
ORDER BY ordinal_position;
```

### Paso 2: Opciones según el resultado

#### Opción A: Si la columna se llama diferente (ej: `role_name`)

Actualiza la entidad `src/entities/role.entity.ts`:

```typescript
@Column({ name: 'role_name', type: 'varchar', length: 50, unique: true })
name: string;
```

#### Opción B: Si la columna no existe

Crea la columna:

```sql
ALTER TABLE public.roles 
ADD COLUMN IF NOT EXISTS name VARCHAR(50) UNIQUE;
```

#### Opción C: Si la tabla roles no existe

Crea la tabla completa:

```sql
CREATE TABLE IF NOT EXISTS public.roles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL
);
```

### Paso 3: Verificar también la tabla user_roles

```sql
SELECT column_name 
FROM information_schema.columns 
WHERE table_schema = 'public' 
  AND table_name = 'user_roles';
```

Debería tener:
- `user_id`
- `role_id`

Si no existe, créala:

```sql
CREATE TABLE IF NOT EXISTS public.user_roles (
    user_id INTEGER NOT NULL REFERENCES public.users(id),
    role_id INTEGER NOT NULL REFERENCES public.roles(id),
    PRIMARY KEY (user_id, role_id)
);
```

