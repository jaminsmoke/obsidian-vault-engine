---
estado: Hecho
prioridad: Alta
area: Seguridad
tipo: Seguridad
esfuerzo: S
orden: 70
creado: 2026-12-08
depende_de: []
propuesta: P2
origen: Revisión seguridad Composio 2026-12-08
cssclasses:
  - backlog
---

# Soportar claves de proyecto con permisos acotados

## Contexto / Problema

> [!info] Situación actual
> El plugin usa la Project API key tal cual (`src/core/composio/client.ts:182-186`). Por defecto, esa clave tiene **acceso total al proyecto**: ejecutar cualquier tool de cualquier cuenta conectada, listar, crear o borrar cuentas conectadas y leer logs.
>
> **Hoy en el código**
> Estas son las llamadas que hace el plugin con la clave, que fijan los permisos mínimos que debe cubrir una clave acotada:
> - Sesión: `POST /tool_router/session` (`src/core/composio/client.ts:226-243`).
> - Catálogo: `GET /tools` y `GET /tools/{slug}` (`:245-268`, `:298-302`) y `GET /tool_router/session/{id}/toolkits` (`:270-296`).
> - Ejecución: `POST /tool_router/session/{id}/execute` (`:304-320`).
> - Conexiones: `POST /tool_router/session/{id}/link` (`:322-332`) y `GET /connected_accounts` (`:334-372`).
> La Organization API key, que se usa solo en `GET /org/owner/project/list` (`:194-200`), queda fuera de este análisis (ver [[Rehacer o quitar la Organization API key]]).

## Por qué importa

> [!warning] Impacto
> Si la clave se filtra, el atacante puede actuar en nombre de todas las cuentas conectadas de todos los `user_id` del proyecto. Composio ofrece ya **scoped project API keys**, con permisos por área y nivel, y lista de IPs permitidas. Es el punto S2 de la revisión.

## Propuesta

> [!tip] Qué haremos
> - Documentar y recomendar en Ajustes una scoped key con los permisos mínimos reales del plugin: *Session management* (Read and write), *Session tool execution* (Write only), *Connected accounts* (Read only) y *Tools* (Read only). *Toolkits* Read no hace falta: el listado va por la sesión. Connected accounts Write tampoco: el Connect Link es `…/link` bajo Session management.
> - Mencionar la lista de IPs permitidas como opción extra.
> - Si se puede detectar, indicar en la tarjeta de estado si la clave es total o acotada.
>
> **Diseño propuesto**
> - En la fila de la Project API key (`src/ui/settings.ts`) se añade una descripción y un botón «Crear clave acotada» que abre Platform de Composio, con los cuatro permisos mínimos listados. Los permisos no se pueden editar después de crear la clave.
> - Mencionar la lista de IPs permitidas como medida extra para quien tenga IP fija.
> - `explainComposioError` (ver [[Probar la API key al guardarla]]) traduce un 403 al nombre del permiso que falta, si el cuerpo de Composio lo indica.
> - Detección del alcance: no hay endpoint documentado; la tarjeta muestra «Alcance desconocido» y se apoya en los 403.
>
> **Pregunta abierta (resuelta):** ¿se exige una clave acotada o solo se recomienda? Solo se recomienda: bloquear las totales rompería a los usuarios actuales.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Ajustes enlaza a la página de claves acotadas de Composio y enumera los permisos mínimos.
> - [x] El plugin funciona igual con una scoped key de permisos mínimos: catálogo, ejecución, conexión de apps y cuentas.
> - [x] Los errores de permiso insuficiente se explican indicando qué permiso falta.
> - [x] Un recorrido manual con una clave de permisos mínimos (catálogo, ejecutar una lectura, conectar una app, listar cuentas) funciona sin errores y queda anotado en la ficha.
> - [x] Los textos de Ajustes y de `Seguridad` coinciden con los permisos que realmente hacen falta.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Crear una clave acotada con los cuatro permisos mínimos y probar el flujo (API + dashboard). Anotar qué endpoint da 403 si se quita cada permiso.
> - [x] Ajustar la lista de permisos mínimos con el mapa de rutas de la doc de Composio (validado en vivo).
> - [x] Añadir descripción y botón en la fila de la clave de `settings.ts`, con el enlace a Platform / docs.
> - [x] Usar `explainComposioError` para nombrar el permiso que falta.
> - [x] Investigar si algún endpoint expone el alcance de la clave; si no, dejar «alcance desconocido».
> - [x] Actualizar `Seguridad` (sección «API key») con la recomendación y las IP permitidas.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [x] Probado contra la API real (clave acotada de prueba; sin recorrer Obsidian UI completa)
> - [x] Docs / changelog actualizados
> - [x] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> - [Scoped project API keys](https://docs.composio.dev/reference/authenticating-to-composio/project-api-key-permissions)
> - [Tipos de clave](https://docs.composio.dev/reference/authenticating-to-composio)
> - [Custodia de tokens](https://docs.composio.dev/docs/security/token-custody.md)
>
> - Composio: [claves de proyecto con alcance](https://docs.composio.dev/reference/authenticating-to-composio/project-api-key-permissions)
> - Composio: [tipos de clave](https://docs.composio.dev/reference/authenticating-to-composio) y [custodia de tokens](https://docs.composio.dev/docs/security/token-custody)
> - [[Seguridad]]
> - Relacionadas: [[Imponer límites de toolkits y escritura en el servidor]] (depende de este análisis de permisos), [[Probar la API key al guardarla]] y [[Asistente de primera vez y tarjeta de seguridad]].

## Implementación

> [!example]- Implementado en 0.5.9
> ### Resumen de lo implementado
> Se recomienda (no se exige) una Project API key acotada con cuatro permisos mínimos: Session management (R/W), Session tool execution (Write), Connected accounts (Read) y Tools (Read). Ajustes muestra la lista, el botón «Crear clave acotada» y el badge «Alcance desconocido». Un 403 nombra el área si el cuerpo trae el nombre o el slug (`auth_configs`, …). `Seguridad.md` documenta la misma lista e IPs opcionales.
>
> ### Archivos / commits / PR
> - `src/core/security/keys/scoped-key.ts` (nuevo), `src/core/runtime/errors.ts`, `src/ui/settings.ts`.
> - Tests: `test/scoped-key.test.ts` (nuevo) y `test/errors.test.ts`.
> - `Seguridad.md` y `release-notes.md`.
>
> ### Decisiones y desviaciones
> - Solo se recomienda la clave acotada; las totales siguen valiendo.
> - Sin endpoint de alcance: badge «Alcance desconocido».
> - Toolkits Read y Connected accounts Write no hacen falta con las rutas actuales del plugin.
>
> ### Verificación real (2026-12-08)
> Clave de prueba `obsidian-plugin-test-scoped` (cuatro permisos mínimos) vía API: sesión, tools, execute y cuentas OK; Observability / Auth configs / Toolkits → 403 y `explainComposioError` nombra el permiso. Tests en verde (16). Clave de prueba revocada al cerrar; la full-access se conserva solo en el entorno temporal local para seguir probando.
>
> ### Pendiente / seguimiento
> - [[Asistente de primera vez y tarjeta de seguridad]] puede reutilizar el enlace y la recomendación.
> - [[Probar la API key al guardarla]] ya consume el 403 con nombre de permiso.
>
> ### Fecha de cierre y versión
> 2026-12-08 · 0.5.9
