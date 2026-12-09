---
estado: Hecho
prioridad: Media
area: Seguridad
tipo: Seguridad
esfuerzo: S
orden: 60
creado: 2026-12-08
depende_de: []
propuesta: P9
origen: Revisión seguridad Composio 2026-12-08
cssclasses:
  - backlog
---

# Detectar el cifrado débil de Linux (basic_text)

> [!note] Release 0.5.12
> Cerrada junto a [[Rehacer o quitar la Organization API key]] en **0.5.12**.

## Contexto / Problema

> [!info] Situación actual
> SecretStorage (0.5.11) es el almacén principal; el cifrado legado de Electron sigue como respaldo. En Linux, `basic_text` no es cifrado real y había que avisarlo.

## Por qué importa

> [!warning] Impacto
> Sin detectar `basic_text`, el distintivo podía decir «cifrado» cuando Electron usa una contraseña fija.

## Propuesta

> [!tip] Qué hicimos
> `encryptionBackend()` clasifica el backend; en Linux `basic_text` → débil (ámbar), libsecret/kwallet → fuerte; Windows/macOS → fuerte. Ajustes muestra badge y texto en «Almacén de las claves». No se bloquea el guardado.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Con backend `basic_text`, el distintivo pasa a aviso y explica el riesgo.
> - [x] En Windows y macOS el comportamiento no cambia (fuerte).
> - [x] La comprobación no registra ni muestra la clave.
> - [x] Un backend desconocido se trata como aviso suave.
> - [x] Tests de `encryptionBackend` con `safeStorage` simulado.

## Plan / Tareas

> [!abstract] Pasos
> - [x] `encryptionBackend()` / `encryptionBackendLabel()` en `secure.ts`.
> - [x] Tests en `test/secure.test.ts`.
> - [x] Badge y fila «Almacén» en `settings.ts`.
> - [x] Docs en Seguridad / README / release-notes.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [x] Probado en Obsidian (Windows: badge SecretStorage; lógica Linux cubierta por tests)
> - [x] Docs / changelog actualizados

## Documentación / Enlaces

> [!note] Enlaces
> - Electron: [`safeStorage`](https://www.electronjs.org/docs/latest/api/safe-storage)
> - [[Seguridad]]
> - Relacionada: [[Migrar el almacén de claves a SecretStorage de Obsidian]]

## Implementación

> [!example]- Resumen
>
> ### Resumen de lo implementado
> Clasificación del backend legado y avisos en Ajustes cuando es débil o desconocido.
>
> ### Archivos / commits / PR
> `src/core/security/keys/secure.ts`, `src/ui/settings.ts`, `test/secure.test.ts`, README, Seguridad, release-notes.
>
> ### Decisiones y desviaciones
> Con SecretStorage activo el badge principal sigue siendo verde; el aviso de `basic_text` aparece en la descripción del almacén (y badge secundario si no hay SecretStorage).
>
> ### Pendiente / seguimiento
> Ninguno.
>
> ### Fecha de cierre y versión
> 2026-12-08 · 0.5.12
