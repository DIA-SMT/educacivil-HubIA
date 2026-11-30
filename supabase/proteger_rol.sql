-- Protege la columna profiles.role: un usuario común no puede darse (ni sacarse) el
-- rol de admin, aunque las reglas de la tabla le permitan editar su propio perfil
-- (lo necesita para cargar nombre y DNI en "Mi perfil").
--
-- Solo pueden cambiar el rol:
--   - el panel admin de Hub IA (usa la service role, después de verificar que quien
--     lo pide es admin: setUserAdminRole en app/admin/actions.ts);
--   - alguien con acceso a la base (SQL Editor de Supabase).
--
-- Correr una sola vez en el SQL Editor de Supabase. Es idempotente.

create or replace function public.proteger_rol_perfil()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  -- auth.role() viene del token del pedido: 'anon' o 'authenticated' para vecinos,
  -- 'service_role' para el servidor y null en el SQL Editor.
  if coalesce(auth.role(), '') in ('anon', 'authenticated') then
    if tg_op = 'INSERT' and new.role = 'admin' then
      raise exception 'No se puede crear un perfil con rol de administrador'
        using errcode = '42501';
    end if;
    if tg_op = 'UPDATE' and new.role is distinct from old.role then
      raise exception 'Solo un administrador puede cambiar el rol'
        using errcode = '42501';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists proteger_rol_perfil on public.profiles;
create trigger proteger_rol_perfil
  before insert or update on public.profiles
  for each row execute function public.proteger_rol_perfil();

-- Para revisar cómo quedaron las reglas de la tabla (opcional):
-- select policyname, cmd, roles, qual, with_check from pg_policies where tablename = 'profiles';
-- select tgname from pg_trigger where tgrelid = 'public.profiles'::regclass and not tgisinternal;
