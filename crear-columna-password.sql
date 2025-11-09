-- Script para crear la columna password_hash si no existe
-- Ejecuta este SQL en tu base de datos PostgreSQL

-- Opción 1: Si la columna no existe, créala
ALTER TABLE public.users 
ADD COLUMN IF NOT EXISTS password_hash VARCHAR(255);

-- Opción 2: Si la columna se llama diferente, verifica primero:
-- SELECT column_name FROM information_schema.columns 
-- WHERE table_schema = 'public' AND table_name = 'users';

-- Opción 3: Si necesitas renombrar una columna existente:
-- ALTER TABLE public.users RENAME COLUMN password TO password_hash;

