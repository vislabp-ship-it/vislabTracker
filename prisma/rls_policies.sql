
-- 1. Habilitar RLS en todas las tablas
ALTER TABLE "User" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Order" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Task" ENABLE ROW LEVEL SECURITY;

-- 2. Políticas para ÓRDENES
-- Permitir SELECT a todos los usuarios autenticados
CREATE POLICY "Permitir SELECT a autenticados en Order"
ON "Order" FOR SELECT TO authenticated USING (true);

-- Permitir INSERT a todos los usuarios autenticados
CREATE POLICY "Permitir INSERT a autenticados en Order"
ON "Order" FOR INSERT TO authenticated WITH CHECK (true);

-- Permitir UPDATE a todos los usuarios autenticados
CREATE POLICY "Permitir UPDATE a autenticados en Order"
ON "Order" FOR UPDATE TO authenticated USING (true);

-- 3. Políticas para TAREAS
-- Permitir todo el control a usuarios autenticados
CREATE POLICY "Acceso total a autenticados en Task"
ON "Task" FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 4. Políticas para USUARIOS
-- Permitir lectura de perfiles a otros usuarios del equipo
CREATE POLICY "Lectura de perfiles para equipo"
ON "User" FOR SELECT TO authenticated USING (true);

-- 5. Nota de seguridad:
-- En Supabase, estas políticas solo aplican si se usa el cliente de Supabase (PostgREST).
-- Al usar Prisma con la DATABASE_URL (postgres user), Prisma actúa como superusuario
-- y NO está restringido por estas políticas. Esto es lo normal para apps de servidor.
