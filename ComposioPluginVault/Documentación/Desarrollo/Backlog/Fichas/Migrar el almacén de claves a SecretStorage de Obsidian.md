---
estado: Hecho
prioridad: Alta
area: Seguridad
tipo: Seguridad
esfuerzo: M
orden: 90
creado: 2026-12-08
depende_de:
  - "[[Rehacer o quitar la Organization API key]]"
propuesta: P3
origen: Revisión seguridad Composio 2026-12-08
cssclasses:
  - backlog
---

# Migrar el almacén de claves a SecretStorage de Obsidian

## Contexto / Problema

> [!info] Situación actual
> Las API keys se cifran con la API **síncrona** de Electron `safeStorage`, obtenida con `window.require("@electron/remote")` (`src/core/security/keys/secure.ts`), y el texto cifrado se guarda en `data.json`.

## Por qué importa

> [!warning] Impacto
> Electron elimina `safeStorage` síncrono en Electron 46. Obsidian ofrece `app.secretStorage` y `SecretComponent` desde 1.11.4 / 1.13.2. El plugin ya exige 1.15.1.

## Propuesta

> [!tip] Qué haremos
> Guardar las claves en SecretStorage, migrar desde el cifrado legado, UI nativa, `keyRevision` para `accountScope`, respaldo legado si no hay SecretStorage.
>
> **Decisión:** ids fijos por defecto; `SecretComponent` permite vincular otro id. Se migran Project y Organization.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Tras actualizar, la clave existente sigue funcionando sin volver a pegarla.
> - [x] `data.json` ya no contiene `projectApiKeyEncrypted` ni `orgApiKeyEncrypted` con valor.
> - [x] El usuario elige o crea el secreto desde la interfaz nativa de Obsidian.
> - [x] Borrar la clave también borra o desvincula el secreto.
> - [x] `accountScope` ya no depende de ningún texto cifrado y cambia al cambiar de clave.
> - [x] Si SecretStorage no está disponible o falla, el plugin avisa claramente y no pierde la clave existente.
> - [x] Pruebas de la migración con un SecretStorage simulado: clave cifrada presente, clave ausente y descifrado fallido.

## Plan / Tareas

> [!abstract] Pasos
> - [x] API de Obsidian (`SecretStorage` / `SecretComponent`).
> - [x] `src/core/security/keys/secrets.ts` + tests.
> - [x] `keyRevision` en `accountScope`.
> - [x] Migración en `loadSettings`.
> - [x] `setProjectApiKey` / `setOrgApiKey` con SecretStorage.
> - [x] `SecretComponent` en Ajustes.
> - [x] Prueba manual en Obsidian.
> - [x] `Seguridad` + release notes.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [x] Probado en Obsidian
> - [x] Docs / changelog actualizados
> - [x] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> - Obsidian: [guardar secretos](https://docs.obsidian.md/Plugins/Guides/Store+secrets)
> - [[Seguridad]]
> - Relacionadas: [[Detectar el cifrado débil de Linux (basic_text)]], [[Rehacer o quitar la Organization API key]], [[Prototipo de OAuth con Composio Connect]]

## Implementación

> [!example]- Implementado en 0.5.11
> ### Resumen de lo implementado
> Las claves viven en SecretStorage; `data.json` solo guarda `projectApiKeySecretId` / `orgApiKeySecretId`. Al cargar se migra el cifrado legado y se borra. Ajustes usa `SecretComponent` (badge «SecretStorage»). `accountScope` usa `keyRevision`.
>
> ### Archivos / commits / PR
> - `src/core/security/keys/secrets.ts`, `src/main.ts`, `src/core/composio/client.ts`, `src/ui/settings.ts`
> - Tests: `test/secrets.test.ts`, `test/composio-flow.test.ts`
> - `Seguridad.md`, `release-notes.md`
>
> ### Decisiones y desviaciones
> - Org key también migrada (fácil de retirar si se elimina después).
> - Sin `deleteSecret`: al borrar se desvincula y se intenta vaciar el secreto.
> - Respaldo `safeStorage` si SecretStorage no está.
>
> ### Verificación real (2026-12-08)
> Build instalado en la bóveda; tras `app:reload`, `data.json` pasó a `projectApiKeySecretId=composio-tools-project-api-key` con `projectApiKeyEncrypted` vacío. Ajustes: «Plugin configurado» + badge SecretStorage + clave «Guardada». Comandos del plugin responden 204; panel con 1769 herramientas.
>
> ### Pendiente / seguimiento
> - [[Rehacer o quitar la Organization API key]]
> - [[Detectar el cifrado débil de Linux (basic_text)]] queda absorbida (SecretStorage no usa `basic_text`)
>
> ### Fecha de cierre y versión
> 2026-12-08 · 0.5.11
