# AGENTS

## Proyecto
- Aplicacion web con `Next.js 16`, `React 19`, `TypeScript` y `Tailwind CSS 4`.
- El acceso a datos se realiza con `@supabase/supabase-js` contra una base de datos PostgreSQL en Supabase.
- El objetivo actual del repo es mostrar una vista minima de cursos, modulos, estudiantes, registros y calificaciones.

## Estructura relevante
- `src/app`: entrypoints de la app y estilos globales.
- `src/components`: componentes de interfaz, incluido el dashboard principal.
- `src/dao`: acceso a datos y logica de carga.
- `src/data`: datos de ejemplo usados para el seed inicial.
- `src/models`: tipos compartidos del dominio.
- `src/lib/supabase`: creacion del cliente de Supabase para servidor.
- `supabase/schema.sql`: esquema base de la base de datos.

## Reglas de trabajo
- Leer `AGENTS.md` y `contexto_proyecto.md` al iniciar una nueva sesion sobre este repo.
- Mantener `contexto_proyecto.md` como fuente de verdad del estado funcional y operativo del sistema.
- Usar `CLAUDE.md` solo para importar `@AGENTS.md` y añadir ajustes minimos si hicieran falta.
- No documentar funcionalidades futuras como si ya estuvieran implementadas.
- Si cambia el esquema, los flujos funcionales o el setup, actualizar la documentacion raiz en el mismo trabajo.

## Comandos
- `npm run dev`: desarrollo local.
- `npm run build`: build de produccion.
- `npm run start`: servidor de produccion.
- `npm run lint`: comprobacion de lint con ESLint.

## Configuracion
- Variables requeridas en entorno:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

## Notas tecnicas
- La pagina principal fuerza renderizado dinamico con `export const dynamic = "force-dynamic"`.
- El DAO hace seed automatico si la tabla `curso` esta vacia.
- No hay CRUD, autenticacion ni mutaciones de usuario implementadas en este estado del proyecto.
