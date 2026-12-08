---
estado: Por hacer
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
> La lista **Toolkits permitidos** de Ajustes solo limita lo que muestra el panel. La sesión de Tool Router se crea sin allowlist a propósito (`src/api/composio.ts:213-231`, comentario en `:213-214`, `SESSION_VERSION = 3`) y `execute()` (`src/api/composio.ts:304-320`) acepta cualquier `tool_slug`. `listTools()` (`src/api/composio.ts:245-268`) solo filtra la lista de la interfaz.
>
> **Hoy en el código**
> - El ajuste «Toolkits permitidos» es un texto separado por comas (`settings.toolkits`, `src/api/composio.ts:6-20`) que solo se usa como filtro `toolkit_slug` en `GET /tools` (`:245-268`).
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
> - Función pura `executionPolicy(settings)` en `src/lib/` que devuelve el trozo de cuerpo para la sesión de ejecución: `toolkits: { enable: [...] }` si «Toolkits permitidos» no está vacío, y `tags: { disable: ["createHint", "updateHint", "destructiveHint"] }` si `allowWriteActions` es falso. Los nombres de las etiquetas vienen de la documentación de Composio sobre acceso a tools.
> - Dos sesiones: la de **conexiones** (catálogo completo, como hoy) y la de **ejecución** (con política). `execute()` usa la segunda. La política se guarda en la sesión (`executionSessionId` + un hash de la política en `data.json`); cambiar «Toolkits permitidos» o `allowWriteActions` invalida solo la sesión de ejecución. `SESSION_VERSION` sube a 4 para renovar las guardadas.
> - Una tool sin etiqueta de tipo no se bloquea en servidor, así que `isWriteTool` (`src/blocks/helpers.ts:12-20`) sigue siendo la segunda barrera.
> - Defensa en profundidad en `ComposioClient.execute`: rechazar antes de enviar un `tool_slug` cuyo toolkit esté fuera de la lista.
> - Comprobar contra la API real que `execute` rechaza de verdad una tool fuera del `enable` y una con etiqueta bloqueada (la documentación habla de que «el agente no puede ver ni llamar» esas tools, pero no de la respuesta exacta).
>
> **Pregunta abierta:** `requireApproval` de Composio está marcado como experimental y exige gestionar `ToolInputRequiredError` y reintentar con la respuesta del usuario. ¿Lo usamos para las escrituras cuando `allowWriteActions` esté activo, o dejamos la confirmación solo en el modal del plugin? Propongo no usarlo en la primera versión.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Con «Toolkits permitidos» = `github`, ejecutar una tool de Gmail desde un bloque falla en el servidor con un mensaje claro.
> - [ ] Con escritura desactivada, una tool de creación o borrado falla aunque se llame sin pasar por la interfaz.
> - [ ] La pestaña Conexiones sigue mostrando todas las apps.
> - [ ] Tests del cuerpo enviado a `POST /tool_router/session`.
> - [ ] Cambiar «Toolkits permitidos» o `allowWriteActions` renueva la sesión de ejecución y no la de conexiones.
> - [ ] Una tool sin etiqueta de tipo sigue pasando por `isWriteTool` y se bloquea con la escritura desactivada.
> - [ ] Un test comprueba que `ComposioClient.execute` rechaza un toolkit fuera de la lista sin llamar a `requestUrl`.

## Plan / Tareas

> [!abstract] Pasos
> <!-- Pasos de implementación, en orden. -->
>
> - [ ] Confirmar con [[Soportar claves de proyecto con permisos acotados]] que la sesión de ejecución con política funciona con una clave acotada.
> - [ ] Escribir `executionPolicy(settings)` y sus tests (varios toolkits, vacío, escritura on/off).
> - [ ] Separar la sesión de conexiones y la de ejecución en `ComposioClient` (`createSession`, `requestSession`, `resetSession`, `accountScope`) y guardar `executionSessionId` y el hash de la política.
> - [ ] Subir `SESSION_VERSION` y probar la migración de sesiones guardadas.
> - [ ] Hacer que `execute()` use la sesión de ejecución y añadir la comprobación previa de toolkit.
> - [ ] Probar a mano contra Composio: tool de Gmail con `github` permitido, y creación/borrado con escritura desactivada. Anotar los mensajes de error y traducirlos en `explainComposioError`.
> - [ ] Actualizar `Seguridad` y el texto de la fila «Toolkits permitidos» de Ajustes, que dejará de ser solo un filtro de la lista.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (si aplica)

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

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
>
> ### Resumen de lo implementado
>
> ### Archivos / commits / PR
>
> ### Decisiones y desviaciones
>
> ### Pendiente / seguimiento
>
> ### Fecha de cierre y versión
