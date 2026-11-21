-- Contactos que llegan al sitio. Sprint 3.2 de la fase 3.
--
-- Qué valida la base y qué no: la base protege la integridad (nada vacío,
-- nada gigante, un canal que existe). Las reglas de negocio —un nombre de al
-- menos 2 caracteres, un mensaje de al menos 20, qué servicios se ofrecen—
-- viven solo en Zod (src/lib/contact-schema.ts). Si estuvieran también aquí,
-- estarían escritas en dos sitios, y el día que cambiaran en uno la base
-- rechazaría contactos que la aplicación ya había aceptado.
--
-- Además Zod y Postgres no cuentan igual: Zod cuenta unidades UTF-16 y
-- char_length cuenta caracteres (un emoji vale 2 para Zod y 1 aquí). En los
-- máximos eso juega a favor, porque la base nunca es más estricta que Zod; en
-- un mínimo jugaría en contra.
--
-- Los máximos coinciden con contact-schema.ts.

create table public.contacts (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),

  channel text not null
    constraint contacts_channel_valid check (channel in ('formulario')),
  source_page text not null
    constraint contacts_source_page_length check (char_length(source_page) <= 200),

  name text not null
    constraint contacts_name_not_blank check (char_length(btrim(name)) > 0)
    constraint contacts_name_length check (char_length(name) <= 100),
  email text not null
    constraint contacts_email_not_blank check (char_length(btrim(email)) > 0)
    constraint contacts_email_length check (char_length(email) <= 254)
    constraint contacts_email_has_at check (strpos(email, '@') > 0),
  phone text
    constraint contacts_phone_length check (char_length(phone) <= 40),
  company text
    constraint contacts_company_length check (char_length(company) <= 120),
  -- Sin lista de valores a propósito: la lista vive en src/content/contacto.ts
  -- y Zod la valida. Un servicio nuevo en el sitio no debe exigir una
  -- migración, ni hacer que la base rechace contactos reales mientras tanto.
  service text
    constraint contacts_service_length check (char_length(service) <= 60),
  message text not null
    constraint contacts_message_not_blank check (char_length(btrim(message)) > 0)
    constraint contacts_message_length check (char_length(message) <= 5000),

  consent_at timestamptz not null,
  policy_version text not null
    constraint contacts_policy_version_length check (char_length(policy_version) <= 40)
);

-- Sin columna de IP: la política promete borrarla en 24 horas, y lo que no
-- se guarda no hay que acordarse de borrarlo.

-- Los contactos se leen del más reciente al más antiguo.
create index contacts_created_at_idx on public.contacts (created_at desc);

-- Seguridad explícita, sin depender de auto_expose_new_tables: esa opción
-- puede cambiar en la configuración y esta migración no debe cambiar con ella.
--
-- RLS sin políticas: aunque alguien concediera permisos a anon por error, no
-- vería ni una fila. El revoke quita el permiso sobre la tabla misma, así que
-- la clave pública recibe un error de permisos antes de llegar a las filas.
alter table public.contacts enable row level security;
revoke all on public.contacts from anon, authenticated;

-- Mínimo privilegio: el servidor solo inserta, y lee para el panel. Sin
-- update ni delete hasta que el 3.5 los necesite.
revoke all on public.contacts from service_role;
grant select, insert on public.contacts to service_role;

comment on table public.contacts is
  'Contactos del sitio. Solo se escriben desde el servidor con la clave secreta; ningún navegador los lee.';
comment on column public.contacts.consent_at is
  'Cuándo aceptó la persona la política de tratamiento de datos. La Ley 1581 obliga a conservar la prueba de la autorización.';
comment on column public.contacts.policy_version is
  'Qué versión de la política aceptó (su fecha de vigencia, p. ej. 2026-11-17). Si la política cambia, se sabe quién aceptó la anterior.';
comment on column public.contacts.source_page is
  'Ruta del sitio desde la que llegó el contacto (p. ej. /contacto). Es la medición de qué páginas traen clientes.';
