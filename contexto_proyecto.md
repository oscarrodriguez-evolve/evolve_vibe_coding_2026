# Contexto Del Proyecto

## Resumen funcional
Aplicacion de demostracion que visualiza datos academicos almacenados en Supabase. La home muestra un dashboard minimo con cursos, modulos, estudiantes, registros y calificaciones, priorizando simplicidad y poco codigo. Ademas, el proyecto expone una API HTTP propia con CRUD completo sobre todas las tablas del esquema.

## Estado actual
- Existe una unica pagina en `src/app/page.tsx`.
- La pagina carga datos en servidor mediante `getAppData()` desde `src/dao/app-data-dao.ts`.
- Si la base de datos no tiene cursos, se insertan datos de ejemplo desde `src/data/sample-data.ts`.
- La interfaz visual sigue siendo solo de lectura.
- Existen API routes en `src/app/api` para `cursos`, `estudiantes`, `modulos`, `estudiante-califica-modulo` y `estudiante-registra-curso`.
- La documentacion HTML de la API esta publicada en la ruta navegable `/api-docs`.
- La API permite `GET`, `POST`, `PUT`, `PATCH` y `DELETE` en todos los recursos y expone todos los campos de todas las tablas.
- No hay autenticacion, permisos por rol ni rate limiting en la API.
- No hay panel de administracion ni formularios en la interfaz web.

## Modelo funcional
- `curso`: entidad principal con titulo y descripcion.
- `modulo`: pertenece a un curso mediante `id_curso`.
- `estudiante`: persona inscrita con nombre, email y fecha de inscripcion.
- `estudiante_registra_curso`: relacion N:M entre estudiantes y cursos.
- `estudiante_califica_modulo`: relacion N:M entre estudiantes y modulos con puntuacion y comentario.

## Flujo principal
1. La home solicita los datos al DAO de servidor.
2. El DAO crea un cliente Supabase usando variables de entorno publicas configuradas en servidor.
3. El DAO comprueba si la tabla `curso` esta vacia.
4. Si no hay datos, ejecuta un seed con contenido de ejemplo.
5. Recupera cursos, estudiantes, modulos, calificaciones y registros.
6. `Dashboard` renderiza metricas, tarjetas de cursos, estudiantes y relaciones del modelo.
7. Las API routes reutilizan el cliente de Supabase en servidor para operar directamente sobre cada tabla del esquema.
8. La documentacion HTML de la API se genera en `api/api-docs/index.html`.

## Restricciones y decisiones actuales
- El proyecto depende de que existan `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
- El seed automatico se basa en que `curso` tenga cero filas; no existe mecanismo de migraciones o seeds versionados dentro del frontend.
- `supabase/schema.sql` define el esquema base, pero no hay automatizacion visible en el repo para aplicarlo.
- La API se ha implementado deliberadamente sin capa de seguridad ni restricciones de exposicion; cualquier cliente con acceso a la aplicacion puede operar sobre todos los recursos.
- Los recursos con clave primaria compuesta usan identificadores en path separados por coma y en orden fijo.
- El sistema esta pensado como demo educativa y no como backoffice productivo.

## Archivos clave
- `src/app/page.tsx`: entrada de la home.
- `src/components/dashboard.tsx`: composicion de la vista principal.
- `src/dao/app-data-dao.ts`: lectura de datos y seed inicial.
- `src/data/sample-data.ts`: dataset de ejemplo.
- `src/app/api/[resource]/route.ts`: endpoints de coleccion para listado y alta.
- `src/app/api/[resource]/[id]/route.ts`: endpoints de detalle para consulta, actualizacion y borrado.
- `src/app/api-docs/route.ts`: publica el HTML de documentacion generado en `api/api-docs/index.html`.
- `src/lib/api/resources.ts`: configuracion de recursos, campos y claves primarias expuestas.
- `src/lib/api/crud.ts`: logica CRUD generica para las API routes.
- `src/lib/supabase/server.ts`: creacion del cliente de Supabase.
- `api/README.md`: resumen de diseno de la API generada.
- `api/api-docs/index.html`: documentacion HTML navegable de la API.
- `supabase/schema.sql`: definicion SQL del modelo relacional.

## Pendientes de validacion
- No hay README raiz ni guia de arranque mas alla de los scripts del `package.json`.
- No hay evidencia en el repo de politicas RLS, gestion de secretos privados ni despliegue automatizado.
- No hay tests automatizados de las API routes ni contrato OpenAPI machine-readable.
