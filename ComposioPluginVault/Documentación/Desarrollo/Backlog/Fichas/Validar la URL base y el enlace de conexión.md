---
estado: Hecho
prioridad: Alta
area: Seguridad
tipo: Seguridad
esfuerzo: S
orden: 40
creado: 2026-12-08
depende_de: []
propuesta: P4
origen: Revisión seguridad Composio 2026-12-08
cssclasses:
  - backlog
---

# Validar la URL base y el enlace de conexión

## Contexto / Problema

> [!info] Situación actual
> La **URL base de la API** se guarda sin validar: solo se recorta la barra final (`src/core/composio/settings/settings.ts:43-46`). Todas las peticiones envían la API key a esa URL (`src/core/composio/client.ts:127-141`, cabeceras en `:182-192`). Además, el `redirect_url` del Connect Link se abre en el navegador sin comprobar esquema ni host (`src/main.ts:554-560`, `src/core/runtime/open-external.ts:11-21`).
>
> **Hoy en el código**
> - `applyControlValue` solo recorta espacios y la barra final de `baseUrl` (`src/core/composio/settings/settings.ts:43-46`) y `ComposioClient.base()` concatena `baseUrl` con cada ruta (`src/core/composio/client.ts:127-129`).
> - `requestUrl` envía la clave en la cabecera `x-api-key` o `x-org-api-key` (`composio.ts:131-141`, `:182-192`) a cualquier destino.
> - El `redirect_url` del Connect Link llega a `shell.openExternal` sin comprobar esquema ni host (`src/main.ts:554-560`, `src/core/runtime/open-external.ts:11-21`). Otros enlaces sí pasan por `safeHref`, que solo admite http(s).

## Por qué importa

> [!warning] Impacto
> Si otro plugin, un `data.json` manipulado en una bóveda compartida o sincronizada, o un ajuste copiado a ciegas cambia `baseUrl`, la clave viaja a un servidor ajeno. Un `redirect_url` inesperado podría abrir `file:` u otros esquemas. Es el punto S3 de la revisión: riesgo medio-alto y arreglo pequeño.

## Propuesta

> [!tip] Qué haremos
> - Aceptar solo URLs `https://`. Avisar y pedir confirmación si el host no es `*.composio.dev`.
> - Antes de abrir el Connect Link, comprobar que usa `https://` y un host de Composio.
> - Si `baseUrl` no es válida, no enviar ninguna petición con la clave y mostrarlo en la tarjeta de estado.
>
> **Diseño propuesto**
> - Función pura `validateBaseUrl(texto)` en `src/core/composio/settings/settings.ts`, que devuelve `{ ok, motivo, pideConfirmar }`. Reglas: `new URL()` válida, protocolo `https:`, sin credenciales (`usuario:clave@`), sin consulta ni fragmento. Host `composio.dev` o `*.composio.dev` → correcto; otro host → pide confirmación.
> - `ComposioClient.base()` (`composio.ts:127`) revalida y lanza `ComposioError` antes de `requestUrl`, para que un `data.json` manipulado no llegue a enviar nada.
> - `isComposioLink(url)` en `open-external.ts`: `https:` y host `*.composio.dev`. Si no pasa, se muestra el motivo y se ofrece copiar la dirección en lugar de abrirla.
> - La confirmación del host ajeno es un `Modal` que enseña el host completo, útil para quien use un proxy o una instancia propia.
>
> **Pregunta abierta:** ¿se permite `http://localhost` para pruebas con un servidor simulado? Propongo que no por defecto y, si hace falta, un ajuste avanzado explícito.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Una `baseUrl` con `http://` u otro esquema se rechaza con un mensaje claro y no se guarda.
> - [x] Una `baseUrl` `https://` de un host ajeno a Composio pide confirmación explícita antes de guardarse.
> - [x] Un `redirect_url` que no sea `https://` de Composio no se abre; se muestra el motivo.
> - [x] Tests de `applyControlValue` para los casos anteriores.
> - [x] Una `baseUrl` con credenciales (`https://usuario:clave@…`), consulta o fragmento se rechaza con un mensaje claro.
> - [x] Si `data.json` trae una `baseUrl` inválida, el cliente no envía ninguna petición con la clave y la tarjeta de estado lo indica.
> - [x] Tests de `isComposioLink` y de `ComposioClient` con `baseUrl` inválida: `requestUrl` no se llama (`test/composio-flow.test.ts`).

## Plan / Tareas

> [!abstract] Pasos
> <!-- Pasos de implementación, en orden. -->
>
> - [x] Escribir `validateBaseUrl` en `src/core/composio/settings/settings.ts` y sus casos en `test/settings-mapping.test.ts`.
> - [x] Usarla en `applyControlValue`: rechazar con mensaje (sin guardar) o pedir confirmación para hosts ajenos en la fila «URL base de la API» de `src/ui/settings.ts`.
> - [x] Validar en `ComposioClient.base()` (`composio.ts:127`) y fallar antes de `requestUrl` (`:141`).
> - [x] Añadir `isComposioLink` a `open-external.ts` y usarlo en `main.ts:554-560`.
> - [x] Mostrar «URL base no válida» en la tarjeta de estado (`settings.ts:240-291`).
> - [x] Actualizar `Seguridad` con la regla de la URL base.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [x] Probado en Obsidian
> - [x] Docs / changelog actualizados
> - [x] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> - [[Seguridad]]
> - Composio: [tipos de clave y destinos](https://docs.composio.dev/reference/authenticating-to-composio)
> - MDN: [`URL`](https://developer.mozilla.org/en-US/docs/Web/API/URL)
> - Electron: [no usar `shell.openExternal` con contenido no confiable](https://www.electronjs.org/docs/latest/tutorial/security)
> - Relacionada: [[Probar la API key al guardarla]] (envía la clave al guardar, así que conviene validar el destino antes).

## Implementación

> [!example]- Implementado en 0.5.3
> ### Resumen de lo implementado
> `validateBaseUrl` (pura) acepta solo `https://` sin usuario, contraseña, consulta ni fragmento; `composio.dev` y sus subdominios pasan, y un host ajeno devuelve `pideConfirmar` con el host en el motivo. `applyControlValue` no guarda una URL imposible y, para un host ajeno, devuelve la URL pendiente; `ConfirmHostModal` la enseña completa y solo la aplica si se confirma. `ComposioClient.base()` revalida antes de `requestUrl`, así que un `data.json` manipulado no envía la clave. `isComposioLink` exige `https://` y host de Composio antes de abrir el Connect Link. La tarjeta de estado y la fila de Ajustes explican el motivo.
>
> ### Archivos / commits / PR
> - `src/core/composio/settings/settings.ts`, `src/core/composio/client.ts`, `src/core/runtime/open-external.ts`, `src/main.ts`, `src/ui/settings.ts`, `src/ui/modals.ts`.
> - Tests: `test/settings-mapping.test.ts` (validación y confirmación), `test/open-external.test.ts` (nuevo) y `test/composio-flow.test.ts` (la clave no sale con una URL inválida).
> - `Documentación/Seguridad.md` y `release-notes.md`.
>
> ### Decisiones y desviaciones
> - El control declarativo usa `validate` de Obsidian para el error en línea; la confirmación del host ajeno se resuelve en `setControlValue` con un modal, porque `validate` no puede pedir confirmación.
> - El cliente permite un host ajeno ya confirmado (proxy o instancia propia) y solo bloquea las URLs imposibles; bloquear todo host que no sea de Composio rompería esos casos.
> - «Probar conexión» se deshabilita mientras la URL sea inválida.
>
> ### Pendiente / seguimiento
> - [[Probar la API key al guardarla]] reutiliza esta validación antes de enviar la clave al guardar.
> - [[Asistente de primera vez y tarjeta de seguridad]] puede apoyarse en este estado de la tarjeta.
>
> ### Fecha de cierre y versión
> 2026-12-08 · 0.5.3
