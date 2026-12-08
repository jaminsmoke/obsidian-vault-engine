---
estado: Por hacer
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
> Las API keys se cifran con la API **síncrona** de Electron `safeStorage`, obtenida con `window.require("@electron/remote")` (`src/lib/secure.ts:7-27`), y el texto cifrado se guarda en `data.json` (`src/main.ts:655-662`).
>
> **Hoy en el código**
> - `secure.ts` obtiene `safeStorage` con `window.require("@electron/remote")` y expone `isEncryptionAvailable`, `encryptSecret` y `decryptSecret` (`src/lib/secure.ts:7-27`, `:29`, `:48`, `:58`).
> - `loadSettings` descifra las claves al arrancar y las deja en claro en memoria (`src/main.ts:611-653`). `saveSettings` guarda solo el texto cifrado (`:655-662`). `setProjectApiKey` y `setOrgApiKey` fallan si no pueden cifrar (`:664-691`, `:693-712`).
> - `accountScope` se calcula con la clave cifrada (`src/api/composio.ts:121-124`), así que al quitarla de `data.json` habrá que usar otra cosa para detectar un cambio de clave.
> - Las filas de clave de Ajustes usan un `<input type="password">` propio (`src/ui/settings.ts:280-350`).

## Por qué importa

> [!warning] Impacto
> Electron marca esa API como deprecada y la **elimina en Electron 46**. Cuando Obsidian actualice Electron, el plugin no podrá guardar claves, porque `setProjectApiKey` falla si no puede cifrar (`src/main.ts:676-682`). Obsidian ofrece desde la 1.11.4 `app.secretStorage` y `SecretComponent`, y desde la 1.13.2 el control declarativo `type: "secret"`. El plugin ya exige Obsidian 1.15.1 y ya usa ajustes declarativos. Es el punto S7 de la revisión.

## Propuesta

> [!tip] Qué haremos
> - Guardar las claves en `app.secretStorage` y dejar en `data.json` solo el **nombre** del secreto.
> - Migrar una vez: descifrar `projectApiKeyEncrypted` / `orgApiKeyEncrypted` con `safeStorage`, pasarlas a `setSecret` y borrar el texto cifrado antiguo.
> - Usar `SecretComponent` o `control: { type: "secret" }` en Ajustes.
> - Mantener `safeStorage` solo como respaldo de migración durante unas versiones.
>
> **Diseño propuesto**
> - Un módulo `src/lib/secrets.ts` envuelve `app.secretStorage` (`getSecret`, `setSecret`, `listSecrets`) con un nombre fijo con prefijo del plugin, por ejemplo `composio-tools-project-api-key`, para no chocar con otros plugins, ya que los secretos se comparten por nombre.
> - Migración única en `loadSettings`: si hay `projectApiKeyEncrypted` y `decryptSecret` funciona, se guarda en SecretStorage, se borra el campo cifrado y se persiste. El respaldo con `safeStorage` solo sirve para migrar y se retira en unas versiones.
> - En Ajustes, `SecretComponent` o `control: { type: "secret" }` (desde Obsidian 1.13.2; el plugin ya exige 1.15.1) sustituye al input propio.
> - `accountScope` pasa a usar un contador `keyRevision`, no secreto, que sube en cada cambio de clave.
> - Sin API síncrona de Electron: desaparecen `@electron/remote` y la dependencia de la versión de Electron.
>
> **Pregunta abierta:** ¿el nombre del secreto es fijo o elegible por el usuario con el selector nativo de Obsidian? Un nombre elegible permitiría reutilizar un mismo secreto entre plugins o vaults, pero es más fácil equivocarse. Propongo fijo por defecto y elegible desde un ajuste avanzado.
>
> **Pregunta abierta:** ¿migramos también la Organization API key o primero se decide [[Rehacer o quitar la Organization API key]]? Si se decide quitarla, migrarla sería trabajo perdido. Por eso esta ficha depende de P6: primero se decide si la clave de organización se queda.
>
> **Decisión (2026-12-08):** esta migración absorbe [[Detectar el cifrado débil de Linux (basic_text)]]. SecretStorage no usa `safeStorage`, así que el aviso de `basic_text` deja de aplicar; P9 solo se haría como parche si la migración se retrasa.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Tras actualizar, la clave existente sigue funcionando sin volver a pegarla.
> - [ ] `data.json` ya no contiene `projectApiKeyEncrypted` ni `orgApiKeyEncrypted` con valor.
> - [ ] El usuario elige o crea el secreto desde la interfaz nativa de Obsidian.
> - [ ] Borrar la clave también borra o desvincula el secreto.
> - [ ] `accountScope` ya no depende de ningún texto cifrado y cambia al cambiar de clave.
> - [ ] Si SecretStorage no está disponible o falla, el plugin avisa claramente y no pierde la clave existente.
> - [ ] Pruebas de la migración con un SecretStorage simulado: clave cifrada presente, clave ausente y descifrado fallido.

## Plan / Tareas

> [!abstract] Pasos
> <!-- Pasos de implementación, en orden. -->
>
> - [ ] Comprobar en la API de Obsidian (v1.16.0 en `node_modules/obsidian/obsidian.d.ts`, `SecretStorage` en torno a `:8184-8212`) la firma exacta de `getSecret`, `setSecret` y cómo se borra un secreto.
> - [ ] Crear `src/lib/secrets.ts` con un almacén simulable y sus tests.
> - [ ] Sustituir el cálculo de `accountScope` por `keyRevision` (`composio.ts:121-124`) y añadir el campo a los ajustes.
> - [ ] Escribir la migración en `loadSettings` (`main.ts:611-653`) y dejar de persistir el texto cifrado en `saveSettings` (`:655-662`).
> - [ ] Hacer que `setProjectApiKey` y el borrado usen SecretStorage (`main.ts:664-691`).
> - [ ] Sustituir el input de la fila de clave por el control de secreto (`settings.ts:280-350`).
> - [ ] Probar a mano en Obsidian: instalación nueva, migración desde una clave cifrada, borrado y reinicio.
> - [ ] Actualizar `Seguridad` y el `README` (cifrado de la clave y qué viaja con la sincronización del vault).

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> **Depende de:** [[Rehacer o quitar la Organization API key]] (decide si la clave de organización se queda antes de migrarla).
>
> - [Store secrets](https://docs.obsidian.md/Plugins/Guides/Store+secrets)
> - [App.secretStorage](https://docs.obsidian.md/Reference/TypeScript+API/App/secretStorage)
>
> - Obsidian: [guardar secretos](https://docs.obsidian.md/Plugins/Guides/Store+secrets) y [`app.secretStorage`](https://docs.obsidian.md/Reference/TypeScript+API/App/secretStorage)
> - Electron: [`safeStorage`](https://www.electronjs.org/docs/latest/api/safe-storage) (la API síncrona está deprecada y se elimina en Electron 46)
> - [[Seguridad]]
> - Relacionadas: [[Detectar el cifrado débil de Linux (basic_text)]] (parche rápido mientras tanto), [[Rehacer o quitar la Organization API key]] y [[Prototipo de OAuth con Composio Connect]] (guardará el refresh token aquí).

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
