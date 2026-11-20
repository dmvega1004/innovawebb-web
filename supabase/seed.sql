-- Contactos de prueba para la base local. Solo se cargan con
-- `supabase db reset`; nunca llegan a producción.

insert into public.contacts
  (channel, source_page, name, email, phone, company, service, message, consent_at, policy_version)
values
  ('formulario', '/contacto', 'Prueba Local Uno', 'prueba.uno@example.com',
   '+57 300 000 0001', 'Empresa de Prueba S.A.S.', 'desarrollo-web',
   'Mensaje de prueba para la base local. Necesito una web para mi negocio.',
   now() - interval '2 days', '2026-11-17'),
  ('formulario', '/servicios', 'Prueba Local Dos', 'prueba.dos@example.com',
   null, null, null,
   'Mensaje de prueba sin campos opcionales, para ver cómo quedan los nulos.',
   now() - interval '1 hour', '2026-11-17');
