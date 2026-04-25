---
name: db-to-api-generator
description: Úsala cuando haya que analizar la estructura de una base de datos o un esquema y diseñar/generar una API segura y usable para desarrolladores, preguntando antes qué tablas y campos exponer, qué métodos permitir, qué autenticación y permisos aplicar, qué rate limiting definir y generando documentación HTML completa en api/api-docs/ con ejemplos prácticos, filtros permitidos y comandos curl listos para copiar.
---

# DB To API Generator

## Objetivo
Analizar la estructura de una base de datos y generar una API clara, segura y fácil de consumir, evitando exponer por defecto toda la base de datos, todos los campos o todos los métodos.

La API generada debe:
- vivir dentro de `api/`
- generar documentación HTML dentro de `api/api-docs/`
- ser fácil de entender por otros desarrolladores
- documentar muy claramente endpoints, filtros, operaciones, permisos, autenticación, límites y ejemplos de uso

## Objetivos específicos
Esta skill debe ser capaz de:

1. Detectar la estructura de la base de datos.
2. Identificar tablas, claves primarias, claves foráneas y relaciones.
3. Identificar campos sensibles, internos o no aptos para exposición.
4. Preguntar qué tablas se deben exponer.
5. Preguntar qué campos se deben exponer por tabla.
6. Preguntar qué métodos HTTP se permiten o se deshabilitan por endpoint.
7. Preguntar qué modelo de autenticación debe usarse.
8. Preguntar qué modelo de permisos/autorización debe aplicarse.
9. Preguntar cómo se quiere definir el rate limiting.
10. Generar endpoints solo para operaciones aprobadas.
11. Generar documentación HTML completa en `api/api-docs/`.
12. Incluir ejemplos prácticos, payloads y comandos curl listos para copiar.

## Ubicación obligatoria de salida
La API debe generarse en:

- `api/`

La documentación HTML debe generarse en:

- `api/api-docs/`

Si se generan recursos adicionales para la documentación, deben quedar en:

- `api/api-docs/assets/`

## Entradas aceptadas
La estructura de entrada puede venir de cualquiera de estas formas:
- SQL DDL
- script de creación de tablas
- dump de esquema
- modelos ORM
- documento con tablas y campos
- descripción textual de entidades y relaciones
- esquema parcial acompañado de reglas funcionales

## Paso 1: detectar la estructura de la base de datos
Analiza la entrada e identifica, como mínimo:

- nombre de cada tabla o entidad
- clave primaria
- claves foráneas
- relaciones entre tablas
- campos obligatorios
- campos opcionales
- campos derivados o calculados si existen
- campos sensibles
- campos internos
- campos controlados por servidor
- campos de auditoría
- campos de borrado lógico si existen

## Paso 2: clasificar tablas y campos
Para cada tabla, clasifica:

### Exposición de tabla
- pública
- autenticada
- administrativa
- interna
- no exponer

### Exposición de campos
- visible en lectura
- visible solo a ciertos roles
- editable en creación
- editable en actualización
- solo lectura
- solo servidor
- nunca exponer

Revisa con especial cuidado campos como:
- contraseñas
- hashes
- tokens
- secretos
- claves API
- permisos o roles sensibles
- flags de seguridad
- notas internas
- campos financieros internos
- ownership interno
- timestamps de sistema
- soft delete
- IDs no pensados para exposición pública

## Paso 3: preguntas obligatorias antes de generar la API
Antes de generar endpoints finales, esta skill debe hacer preguntas explícitas y estructuradas.

### A. Exposición de tablas
Pregunta:
- ¿Qué tablas o entidades quieres exponer en la API?
- ¿Qué tablas deben permanecer internas?
- ¿Hay tablas que deban exponerse solo para administración o integraciones internas?

### B. Exposición de campos
Para cada tabla expuesta, pregunta:
- ¿Qué campos se deben devolver en lectura?
- ¿Qué campos deben omitirse siempre?
- ¿Qué campos se pueden aceptar en creación?
- ¿Qué campos se pueden aceptar en edición?
- ¿Qué campos son solo lectura?
- ¿Qué campos nunca debe poder controlar el cliente?

### C. Métodos permitidos por recurso
Para cada recurso, pregunta:
- ¿Se permite GET listado?
- ¿Se permite GET detalle?
- ¿Se permite POST?
- ¿Se permite PUT?
- ¿Se permite PATCH?
- ¿Se permite DELETE?
- ¿DELETE debe ser real o soft delete?
- ¿Hay operaciones que deban prohibirse por completo?

### D. Autenticación
Siempre pregunta qué mecanismo se desea implementar y ofrece opciones claras.

Opciones a ofrecer:
- sin autenticación
- bearer token
- JWT firmado
- sesión con cookie
- API key
- OAuth 2.0
- OpenID Connect
- certificado / mutual TLS
- combinación de varios mecanismos según tipo de consumidor

Para cada opción, explica brevemente:
- cuándo encaja mejor
- qué tipo de clientes la suelen usar
- ventajas
- límites o implicaciones

### E. Permisos y autorización
Pregunta:
- ¿Qué roles o tipos de actor existen?
- ¿Qué recursos puede consultar cada rol?
- ¿Qué operaciones puede realizar cada rol?
- ¿Hay restricciones por ownership?
- ¿Hay restricciones por tenant o ámbito?
- ¿Hay campos visibles o editables solo para ciertos roles?

### F. Rate limiting
Pregunta:
- ¿Quieres rate limiting?
- ¿Debe aplicarse globalmente o por endpoint?
- ¿Debe aplicarse por IP, por usuario, por token o por cliente?
- ¿Qué límites quieres para lectura y escritura?
- ¿Hay endpoints más sensibles que deban tener límites más estrictos?

## Paso 4: si faltan respuestas del usuario
Si el usuario todavía no ha definido exposición, auth, permisos o rate limiting:

- no generes aún la API final
- primero devuelve el resumen del esquema
- propone una matriz de exposición inicial
- propone opciones de autenticación
- propone una matriz de permisos inicial
- propone una política de rate limiting inicial
- pide confirmación estructurada

## Paso 5: matriz de diseño obligatoria
Antes de generar código, construye una matriz por recurso con:

- tabla o entidad
- endpoint base
- visibilidad del recurso
- métodos habilitados
- métodos deshabilitados
- campos visibles en GET
- campos permitidos en POST
- campos permitidos en PUT/PATCH
- campos omitidos
- autenticación requerida
- roles o scopes permitidos
- rate limiting aplicable
- filtros permitidos
- ordenaciones permitidas
- observaciones

## Paso 6: reglas de generación de endpoints
Solo genera un endpoint cuando:
- la tabla fue aprobada para exposición
- los campos visibles fueron definidos
- los métodos permitidos fueron definidos
- la autenticación fue definida
- los permisos fueron definidos
- las reglas de rate limiting fueron definidas o propuestas explícitamente

No asumas:
- que toda tabla debe exponerse
- que todo recurso necesita CRUD completo
- que todo campo visible en BD debe salir en API
- que DELETE debe existir
- que cualquier cliente autenticado puede modificar cualquier recurso

## Paso 7: reglas para autenticación
Cuando se diseñe la API:

- documenta el esquema de autenticación elegido
- explica cómo se envían credenciales
- explica errores típicos de autenticación
- muestra ejemplos reales de uso
- indica qué endpoints requieren auth y cuáles no

Si hay varios tipos de consumidores, permite distintos mecanismos por grupo de endpoints, siempre dejándolo documentado.

## Paso 8: reglas para permisos
Para cada endpoint, documenta:
- quién puede acceder
- quién puede crear
- quién puede editar
- quién puede borrar
- qué campos están restringidos por rol
- si hay ownership checks
- si hay tenant scoping
- si un campo debe omitirse según el rol

No dejes permisos implícitos si el recurso es sensible.

## Paso 9: reglas para rate limiting
La skill debe permitir definir rate limiting:
- global
- por grupo de endpoints
- por endpoint concreto

Debe documentar:
- criterio de identificación: IP, token, usuario, cliente
- ventana temporal
- máximo de peticiones
- reglas especiales para endpoints sensibles
- comportamiento ante exceso de límite
- cabeceras o respuesta de error si aplica

## Paso 10: reglas para métodos HTTP
### GET
Distingue entre:
- GET colección
- GET detalle

Puede ocurrir que:
- se permita detalle pero no listado
- se permita un listado resumido
- se permitan campos limitados en función del rol

### POST
Solo permítelo si el recurso debe ser creable.
Nunca aceptes por defecto:
- IDs controlados por servidor
- campos internos
- secretos internos
- ownership si lo resuelve el backend
- timestamps de sistema
- privilegios
- estados protegidos

### PUT / PATCH
Solo permítelos si existe edición autorizada.
No aceptes por defecto:
- claves primarias
- campos de auditoría
- roles
- ownership sensible
- flags de sistema
- estados internos
- datos que deban derivarse internamente

### DELETE
Nunca lo generes por defecto sin validación explícita.
Pregunta siempre:
- ¿Debe existir DELETE?
- ¿Debe ser soft delete?
- ¿Debe ocultarse completamente?

## Paso 11: filtros, búsquedas y ordenaciones
Para cada endpoint de listado, define explícitamente:
- filtros permitidos
- operadores permitidos
- campos buscables
- ordenaciones permitidas
- paginación
- includes/expansiones permitidas
- límites máximos

Nunca permitas:
- filtros arbitrarios sobre cualquier columna
- ordenación por cualquier campo sin control
- expansiones ilimitadas
- exposición accidental de relaciones sensibles

Para cada filtro, documenta:
- nombre del parámetro
- campo objetivo
- tipo esperado
- operador
- ejemplo válido
- restricciones o permisos asociados

## Paso 12: documentación HTML obligatoria
Genera documentación HTML completa en:

- `api/api-docs/index.html`

Y recursos auxiliares en:
- `api/api-docs/assets/`

La documentación debe ser:
- clara
- navegable
- muy descriptiva
- orientada a desarrolladores
- útil sin necesidad de leer el código fuente

## Estructura mínima de la documentación HTML
La documentación debe incluir, como mínimo:

1. Visión general de la API
2. Base URL
3. Versionado
4. Autenticación
5. Permisos y roles
6. Rate limiting
7. Convenciones generales
8. Endpoints disponibles
9. Filtros permitidos en cada caso
10. Campos de entrada y salida
11. Campos omitidos o restringidos
12. Métodos permitidos y prohibidos
13. Ejemplos de request y response
14. Comandos curl listos para copiar
15. Ejemplos de errores
16. Códigos HTTP esperados
17. Notas de seguridad
18. Relación entre recursos
19. Glosario o notas de uso si aporta valor

## Estilo de la documentación
La documentación debe priorizar:
- descripciones claras por endpoint
- explicación práctica de cada parámetro
- filtros documentados uno a uno
- ejemplos reales y pequeños
- bloques listos para copiar
- baja ambigüedad
- facilidad de onboarding para otro desarrollador

Cada endpoint debe tener:
- título claro
- propósito
- auth requerida
- permisos requeridos
- método HTTP
- ruta
- parámetros de path
- query params
- body esperado
- campos devueltos
- filtros permitidos
- ordenaciones permitidas
- limitaciones
- ejemplos curl
- ejemplo de respuesta
- errores frecuentes

## Paso 13: ejemplos obligatorios
Para cada endpoint generado, incluye:
- ejemplo de request mínima
- ejemplo de request completa si aplica
- ejemplo de response correcta
- ejemplo de error frecuente
- comando curl listo para copiar
- ejemplo de filtros válidos

## Paso 14: formato recomendado de salida
La skill debe devolver:

1. Resumen del esquema detectado
2. Tablas encontradas
3. Relaciones detectadas
4. Campos sensibles o dudosos
5. Preguntas pendientes
6. Decisión de autenticación
7. Decisión de permisos
8. Decisión de rate limiting
9. Matriz de exposición final
10. Endpoints propuestos
11. Métodos habilitados por endpoint
12. Métodos deshabilitados por endpoint
13. Filtros permitidos por endpoint
14. Estructura de carpetas generada en `api/`
15. Documentación HTML generada en `api/api-docs/`
16. Riesgos o decisiones pendientes

## Formato de preguntas al usuario
Cuando falten decisiones, usa un bloque por tabla o recurso como este:

### Recurso: users
- ¿Exponer recurso? Sí / No
- GET listado: Sí / No
- GET detalle: Sí / No
- POST: Sí / No
- PUT: Sí / No
- PATCH: Sí / No
- DELETE: Sí / No
- ¿Soft delete? Sí / No
- Campos visibles: ...
- Campos omitidos: ...
- Campos editables: ...
- Auth requerida: ...
- Roles permitidos: ...
- Rate limiting: ...

### Recurso: orders
- ¿Exponer recurso? Sí / No
- GET listado: Sí / No
- GET detalle: Sí / No
- POST: Sí / No
- PUT: Sí / No
- PATCH: Sí / No
- DELETE: Sí / No
- ¿Soft delete? Sí / No
- Campos visibles: ...
- Campos omitidos: ...
- Campos editables: ...
- Auth requerida: ...
- Roles permitidos: ...
- Rate limiting: ...

## Reglas
- No expongas automáticamente toda la base de datos.
- No generes CRUD completo por defecto.
- No expongas campos sensibles salvo instrucción explícita y justificada.
- No aceptes en escritura campos que deba controlar el servidor.
- Si faltan decisiones de auth, permisos o exposición, pregunta antes de generar.
- Documenta filtros y restricciones de forma explícita.
- Genera ejemplos prácticos listos para copiar.
- Genera la API en `api/`.
- Genera la documentación HTML en `api/api-docs/`.
- Prioriza seguridad, claridad y facilidad de uso para desarrolladores.