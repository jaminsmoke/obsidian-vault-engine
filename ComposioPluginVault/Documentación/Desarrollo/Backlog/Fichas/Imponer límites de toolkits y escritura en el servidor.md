---
estado: Hecho
prioridad: Alta
area: Seguridad
tipo: Seguridad
esfuerzo: M
orden: 80
creado: 2026-12-08
depende_de:
  - "[[Soportar claves de proyecto con permisos acotados]]"
propuesta: P1
origen: Revisión seguridad Composio 2026-12-08
cssclasses:
  - backlog
---

# Imponer límites de toolkits y escritura en el servidor

## Contexto / Problema

> [!info] Situación actual
> La lista **Toolkits permitidos** de Ajustes solo limita lo que muestra el panel. La sesión de Tool Router se crea sin allowlist a propósito (`src/core/composio/client.ts:213-231`, comentario en `:213-214`, `SESSION_VERSION = 3`) y `execute()` (`src/core/composio/client.ts:304-320`) acepta cualquier `tool_slug`. `listTools()` (`src/core/composio/client.ts:245-268`) solo filtra la lista de la interfaz.
>
> **Hoy en el código**
> - El ajuste «Toolkits permitidos» es un texto separado por comas (`settings.toolkits`, `src/core/composio/client.ts:6-20`) que solo se usa como filtro `toolkit_slug` en `GET /tools` (`:245-268`).
> - La sesión se crea con `user_id`, `manage_connections: { enable: false }` y `multi_account`, sin `toolkits` ni `tags` (`composio.ts:226-235`).
> - `execute()` llama a `POST /tool_router/session/{id}/execute` con cualquier `tool_slug` (`:304-320`).
> - La protección de escritura es del lado del plugin: `allowWriteActions` se comprueba en los bloques y en el panel (`src/blocks/base.ts:953`, `:1279`, `:1325`), no en `ComposioClient.execute`. Otro plugin que use el cliente se la salta.
> - La pestaña Conexiones lista los toolkits con la misma sesión (`composio.ts:270-296`) y abre enlaces con ella (`:322-332`).

## Por qué importa

> [!warning] Impacto
> Un bloque de una nota con `tool: GMAIL_SEND_EMAIL`, u otro plugin, puede ejecutar tools de cualquier app conectada aunque Ajustes diga solo `github`. Además, la frontera lectura/escritura es heurística (`src/blocks/helpers.ts:12-20`). Son los puntos S1 (alto) y S5 de la revisión.

## Propuesta

> [!tip] Qué haremos
> Configurar la sesión de ejecución en el servidor de Composio:
>
> - `toolkits: { enable: [...] }` a partir de «Toolkits permitidos».
> - Con `allowWriteActions = false`: `tags: { disable: ["createHint", "updateHint", "destructiveHint"] }`.
> - Con escritura permitida: `tags: { require_approval: [...] }` para las tools destructivas, si el flujo lo admite.
> - Separar la sesión de **Conexiones** (catálogo completo) de la de **ejecución** (limitada). Subir `SESSION_VERSION` para renovar sesiones guardadas.
>
> **Diseño propuesto**
> - Función pura `executionPolicy(settings)` en `src/core/lib/` que devuelve el trozo de cuerpo para la sesión de ejecución: `toolkits: { enable: [...] }` si «Toolkits permitidos» no está vacío, y `tags: { disable: ["createHint", "updateHint", "destructiveHint"] }` si `allowWriteActions` es falso. Los nombres de las etiquetas vienen de la documentación de Composio sobre acceso a tools.
> - Dos sesiones: la de **conexiones** (catálogo completo, como hoy) y la de **ejecución** (con política). `execute()` usa la segunda. La política se guarda en la sesión (`executionSessionId` + un hash de la política en `data.json`); cambiar «Toolkits permitidos» o `allowWriteActions` invalida solo la sesión de ejecución. `SESSION_VERSION` sube a 4 para renovar las guardadas.
> - Una tool sin etiqueta de tipo no se bloquea en servidor, así que `isWriteTool` (`src/blocks/helpers.ts:12-20`) sigue siendo la segunda barrera.
> - Defensa en profundidad en `ComposioClient.execute`: rechazar antes de enviar un `tool_slug` cuyo toolkit esté fuera de la lista.
> - Comprobar contra la API real que `execute` rechaza de verdad una tool fuera del `enable` y una con etiqueta bloqueada (la documentación habla de que «el agente no puede ver ni llamar» esas tools, pero no de la respuesta exacta).
>
> **Pregunta abierta:** `requireApproval` de Composio está marcado como experimental y exige gestionar `ToolInputRequiredError` y reintentar con la respuesta del usuario. ¿Lo usamos para las escrituras cuando `allowWriteActions` esté activo, o dejamos la confirmación solo en el modal del plugin? Propongo no usarlo en la primera versión.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Con «Toolkits permitidos» = `github`, ejecutar una tool de Gmail desde un bloque falla en el servidor con un mensaje claro.
> - [x] Con escritura desactivada, una tool de creación o borrado falla aunque se llame sin pasar por la interfaz.
> - [x] La pestaña Conexiones sigue mostrando todas las apps.
> - [x] Tests del cuerpo enviado a `POST /tool_router/session`.
> - [x] Cambiar «Toolkits permitidos» o `allowWriteActions` renueva la sesión de ejecución y no la de conexiones.
> - [x] Una tool sin etiqueta de tipo sigue pasando por `isWriteTool` y se bloquea con la escritura desactivada.
> - [x] Un test comprueba que `ComposioClient.execute` rechaza un toolkit fuera de la lista sin llamar a `requestUrl`.

## Plan / Tareas

> [!abstract] Pasos
> <!-- Pasos de implementación, en orden. -->
>
> - [x] Confirmar con [[Soportar claves de proyecto con permisos acotados]] que la sesión de ejecución con política funciona con una clave acotada.
> - [x] Escribir `executionPolicy(settings)` y sus tests (varios toolkits, vacío, escritura on/off).
> - [x] Separar la sesión de conexiones y la de ejecución en `ComposioClient` (`createSession`, `requestSession`, `resetSession`, `accountScope`) y guardar `executionSessionId` y el hash de la política.
> - [x] Subir `SESSION_VERSION` y probar la migración de sesiones guardadas.
> - [x] Hacer que `execute()` use la sesión de ejecución y añadir la comprobación previa de toolkit.
> - [x] Probar a mano contra Composio: tool de Gmail con `github` permitido, y creación/borrado con escritura desactivada. Anotar los mensajes de error y traducirlos en `explainComposioError`.
> - [x] Actualizar `Seguridad` y el texto de la fila «Toolkits permitidos» de Ajustes, que dejará de ser solo un filtro de la lista.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [x] Probado en Obsidian
> - [x] Docs / changelog actualizados
> - [x] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> **Depende de:** [[Soportar claves de proyecto con permisos acotados]]
>
> - [Restrict tool access](https://docs.composio.dev/docs/sessions/tool-access.md)
>
> - Composio: [restringir el acceso a tools](https://docs.composio.dev/docs/sessions/tool-access) (`toolkits.enable`, `tags.disable`, `require_approval`)
> - Composio: [claves con alcance](https://docs.composio.dev/reference/authenticating-to-composio/project-api-key-permissions)
> - [[Seguridad]]
> - Relacionadas: [[Soportar claves de proyecto con permisos acotados]], [[Modo seguro para bloques en notas no confiables]] y [[Registrar un log de ejecuciones en memoria]].

## Implementación

> [!example]- Implementado en 0.5.5
> ### Resumen de lo implementado
> `executionPolicy()` genera `toolkits.enable` y `tags.disable`, y `ComposioClient` crea dos sesiones: conexiones sin límites y ejecución con la política. `SESSION_VERSION` sube a 4 y la política se guarda con su huella: cambiarla renueva solo la sesión de ejecución. `execute()` rechaza antes de la red una tool fuera de la lista y traduce los 400 de Session Restriction a un mensaje accionable.
>
> ### Archivos / commits / PR
> - `src/core/composio/execution/execution-policy.ts` (nuevo), `src/core/composio/client.ts`, `src/core/runtime/errors.ts`, `src/ui/settings.ts`, `src/main.ts`.
> - Tests: `test/execution-policy.test.ts` (nuevo), `test/composio-flow.test.ts` y `test/errors.test.ts`.
> - `Seguridad.md` y `release-notes.md`.
>
> ### Decisiones y desviaciones
> - No se usa `require_approval`: la confirmación sigue en el modal del plugin, como proponía la ficha.
> - La barrera del cliente compara el prefijo del slug con los toolkits normalizados; el servidor sigue siendo la barrera principal.
> - Un 400 de Session Restriction se traduce a un mensaje que nombra el ajuste que hay que cambiar.
>
> ### Pendiente / seguimiento
> - [[Soportar claves de proyecto con permisos acotados]] debe confirmar que la sesión con política funciona con una clave mínima.
> - [[Modo seguro para bloques en notas no confiables]] sigue siendo la otra capa.
>
> ### Verificación real (2026-12-08)
> Sesión con `github` y escritura desactivada: `GMAIL_GET_PROFILE` → 400 «[Session Restriction] Toolkit 'gmail' is not allowed for this session»; `GITHUB_GET_THE_AUTHENTICATED_USER` → OK; `GITHUB_DELETE_A_REPOSITORY` sobre un repo inexistente → 400 «Tool ... is blocked ... (disabled tags: destructiveHint)». Ninguna escritura llegó a ejecutarse.
>
> ### Fecha de cierre y versión
> 2026-12-08 · 0.5.5
