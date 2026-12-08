---
estado: Por hacer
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
> La **URL base de la API** se guarda sin validar: solo se recorta la barra final (`src/lib/settings-mapping.ts:43-46`). Todas las peticiones envían la API key a esa URL (`src/api/composio.ts:127-141`, cabeceras en `:182-192`). Además, el `redirect_url` del Connect Link se abre en el navegador sin comprobar esquema ni host (`src/main.ts:554-560`, `src/lib/open-external.ts:11-21`).
>
> **Hoy en el código**
> - `applyControlValue` solo recorta espacios y la barra final de `baseUrl` (`src/lib/settings-mapping.ts:43-46`) y `ComposioClient.base()` concatena `baseUrl` con cada ruta (`src/api/composio.ts:127-129`).
> - `requestUrl` envía la clave en la cabecera `x-api-key` o `x-org-api-key` (`composio.ts:131-141`, `:182-192`) a cualquier destino.
> - El `redirect_url` del Connect Link llega a `shell.openExternal` sin comprobar esquema ni host (`src/main.ts:554-560`, `src/lib/open-external.ts:11-21`). Otros enlaces sí pasan por `safeHref`, que solo admite http(s).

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
> - Función pura `validateBaseUrl(texto)` en `src/lib/settings-mapping.ts`, que devuelve `{ ok, motivo, pideConfirmar }`. Reglas: `new URL()` válida, protocolo `https:`, sin credenciales (`usuario:clave@`), sin consulta ni fragmento. Host `composio.dev` o `*.composio.dev` → correcto; otro host → pide confirmación.
> - `ComposioClient.base()` (`composio.ts:127`) revalida y lanza `ComposioError` antes de `requestUrl`, para que un `data.json` manipulado no llegue a enviar nada.
> - `isComposioLink(url)` en `open-external.ts`: `https:` y host `*.composio.dev`. Si no pasa, se muestra el motivo y se ofrece copiar la dirección en lugar de abrirla.
> - La confirmación del host ajeno es un `Modal` que enseña el host completo, útil para quien use un proxy o una instancia propia.
>
> **Pregunta abierta:** ¿se permite `http://localhost` para pruebas con un servidor simulado? Propongo que no por defecto y, si hace falta, un ajuste avanzado explícito.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Una `baseUrl` con `http://` u otro esquema se rechaza con un mensaje claro y no se guarda.
> - [ ] Una `baseUrl` `https://` de un host ajeno a Composio pide confirmación explícita antes de guardarse.
> - [ ] Un `redirect_url` que no sea `https://` de Composio no se abre; se muestra el motivo.
> - [ ] Tests de `applyControlValue` para los casos anteriores.
> - [ ] Una `baseUrl` con credenciales (`https://usuario:clave@…`), consulta o fragmento se rechaza con un mensaje claro.
> - [ ] Si `data.json` trae una `baseUrl` inválida, el cliente no envía ninguna petición con la clave y la tarjeta de estado lo indica.
> - [ ] Tests de `isComposioLink` y de `ComposioClient` con `baseUrl` inválida: `requestUrl` no se llama (`test/composio-flow.test.ts`).

## Plan / Tareas

> [!abstract] Pasos
> <!-- Pasos de implementación, en orden. -->
>
> - [ ] Escribir `validateBaseUrl` en `src/lib/settings-mapping.ts` y sus casos en `test/settings-mapping.test.ts`.
> - [ ] Usarla en `applyControlValue`: rechazar con mensaje (sin guardar) o pedir confirmación para hosts ajenos en la fila «URL base de la API» de `src/ui/settings.ts`.
> - [ ] Validar en `ComposioClient.base()` (`composio.ts:127`) y fallar antes de `requestUrl` (`:141`).
> - [ ] Añadir `isComposioLink` a `open-external.ts` y usarlo en `main.ts:554-560`.
> - [ ] Mostrar «URL base no válida» en la tarjeta de estado (`settings.ts:240-291`).
> - [ ] Actualizar `Seguridad` con la regla de la URL base.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> - [[Seguridad]]
> - Composio: [tipos de clave y destinos](https://docs.composio.dev/reference/authenticating-to-composio)
> - MDN: [`URL`](https://developer.mozilla.org/en-US/docs/Web/API/URL)
> - Electron: [no usar `shell.openExternal` con contenido no confiable](https://www.electronjs.org/docs/latest/tutorial/security)
> - Relacionada: [[Probar la API key al guardarla]] (envía la clave al guardar, así que conviene validar el destino antes).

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
