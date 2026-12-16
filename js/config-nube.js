/*
 * Conexión con la nube (Supabase). Completar con los datos de Project Settings → API Keys:
 *   url:   Project URL, p. ej. 'https://abcdefgh.supabase.co'
 *   clave: publishable key (o anon key). Es pública por diseño: los permisos los controla la base de datos
 *          (ver supabase/esquema.sql). NUNCA poner aquí la secret key ni la service_role key.
 * Si se dejan vacías, la app funciona solo con perfiles locales.
 */
window.ENTRENADOR_NUBE = {
  url: 'https://nrxmenztjgkrwazfibxg.supabase.co',
  clave: 'sb_publishable_PgczhxPldtdOKmLz3L8MCg_7VanZMQh'
};
