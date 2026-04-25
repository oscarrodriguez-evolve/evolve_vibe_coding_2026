# API Generada

Esta carpeta contiene la salida documental del trabajo de la skill `db-to-api-generator`.

## Resumen de diseno aplicado
- Sin autenticacion.
- Sin permisos por rol.
- Sin rate limiting.
- CRUD completo para todas las tablas.
- Todos los campos de cada tabla expuestos en lectura y escritura.

## Recursos expuestos
- `/api/cursos`
- `/api/estudiantes`
- `/api/modulos`
- `/api/estudiante-califica-modulo`
- `/api/estudiante-registra-curso`

## Claves primarias
- `cursos`: `id`
- `estudiantes`: `id`
- `modulos`: `id`
- `estudiante-califica-modulo`: `id_estudiante,id_modulo`
- `estudiante-registra-curso`: `id_curso,id_estudiante`

Para los recursos con clave compuesta, el endpoint de detalle usa los valores separados por coma en el mismo orden definido arriba.

Ejemplos:
- `/api/estudiante-califica-modulo/1,10`
- `/api/estudiante-registra-curso/3,2`

## Documentacion HTML
La documentacion navegable se encuentra en [api-docs/index.html](/Users/oscar/Desktop/PROYECTOS_ANTIGRAVITY/BD/api/api-docs/index.html).
