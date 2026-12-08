---
estado: Por hacer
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
> El plugin usa la Project API key tal cual (`src/api/composio.ts:182-186`). Por defecto, esa clave tiene **acceso total al proyecto**: ejecutar cualquier tool de cualquier cuenta conectada, listar, crear o borrar cuentas conectadas y leer logs.
>
> **Hoy en el código**
> Estas son las llamadas que hace el plugin con la clave, que fijan los permisos mínimos que debe cubrir una clave acotada:
> - Sesión: `POST /tool_router/session` (`src/api/composio.ts:226-243`).
> - Catálogo: `GET /tools` y `GET /tools/{slug}` (`:245-268`, `:298-302`) y `GET /tool_router/session/{id}/toolkits` (`:270-296`).
> - Ejecución: `POST /tool_router/session/{id}/execute` (`:304-320`).
> - Conexiones: `POST /tool_router/session/{id}/link` (`:322-332`) y `GET /connected_accounts` (`:334-372`).
> La Organization API key, que se usa solo en `GET /org/owner/project/list` (`:194-200`), queda fuera de este análisis (ver [[Rehacer o quitar la Organization API key]]).

## Por qué importa

> [!warning] Impacto
> Si la clave se filtra, el atacante puede actuar en nombre de todas las cuentas conectadas de todos los `user_id` del proyecto. Composio ofrece ya **scoped project API keys**, con permisos por área y nivel, y lista de IPs permitidas. Es el punto S2 de la revisión.

## Propuesta

> [!tip] Qué haremos
> - Documentar y recomendar en Ajustes una scoped key con los permisos mínimos: *Session management*, *Session tool execution* (Write only), *Connected accounts* (Read, y Write si se conectan apps desde el plugin), *Tools* (Read) y *Toolkits* (Read).
> - Mencionar la lista de IPs permitidas como opción extra.
> - Si se puede detectar, indicar en la tarjeta de estado si la clave es total o acotada.
>
> **Diseño propuesto**
> - En la fila de la Project API key (`src/ui/settings.ts`) se añade una descripción y un botón «Crear clave acotada» que abre la página de claves de Composio, con los permisos mínimos listados: Session management, Session tool execution (Write), Connected accounts (Read, y Write si se conectan apps desde el plugin), Tools (Read) y Toolkits (Read). Los permisos no se pueden editar después de crear la clave.
> - Mencionar la lista de IPs permitidas como medida extra para quien tenga IP fija.
> - `explainComposioError` (ver [[Probar la API key al guardarla]]) traduce un 403 al nombre del permiso que falta, si el cuerpo de Composio lo indica.
> - Detección del alcance: no se ha encontrado un endpoint documentado que diga si una clave es total o acotada. Hay que investigarlo; si no existe, la tarjeta solo podrá decir «alcance desconocido» y apoyarse en los 403.
>
> **Pregunta abierta:** ¿se exige una clave acotada (rechazando las totales) o solo se recomienda? Propongo solo recomendar con un aviso: bloquear las claves totales rompería a los usuarios actuales.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Ajustes enlaza a la página de claves acotadas de Composio y enumera los permisos mínimos.
> - [ ] El plugin funciona igual con una scoped key de permisos mínimos: catálogo, ejecución, conexión de apps y cuentas.
> - [ ] Los errores de permiso insuficiente se explican indicando qué permiso falta.
> - [ ] Un recorrido manual con una clave de permisos mínimos (catálogo, ejecutar una lectura, conectar una app, listar cuentas) funciona sin errores y queda anotado en la ficha.
> - [ ] Los textos de Ajustes y de `Seguridad` coinciden con los permisos que realmente hacen falta.

## Plan / Tareas

> [!abstract] Pasos
> <!-- Pasos de implementación, en orden. -->
>
> - [ ] Pedir a Jorge que cree una clave acotada con los cinco permisos mínimos y probar el flujo completo (catálogo, ejecución, enlace de conexión y cuentas). Anotar qué endpoint da 403 si se quita cada permiso.
> - [ ] Ajustar la lista de permisos mínimos con el resultado.
> - [ ] Añadir descripción y botón en la fila de la clave de `settings.ts`, con el enlace a la documentación.
> - [ ] Usar `explainComposioError` para nombrar el permiso que falta.
> - [ ] Investigar si algún endpoint expone el alcance de la clave; si no, dejar «alcance desconocido».
> - [ ] Actualizar `Seguridad` (sección «API key») con la recomendación y las IP permitidas.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (si aplica)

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
