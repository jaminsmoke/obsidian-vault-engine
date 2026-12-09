---
estado: Hecho
prioridad: Media
area: Seguridad
tipo: Seguridad
esfuerzo: M
orden: 110
creado: 2026-12-08
depende_de: []
propuesta: P6
origen: Revisión seguridad Composio 2026-12-08
cssclasses:
  - backlog
---

# Rehacer o quitar la Organization API key

> [!note] Release 0.5.12
> Cerrada junto a [[Detectar el cifrado débil de Linux (basic_text)]] en **0.5.12**.
> **Decisión:** Opción A (quitar). Sin org key en el entorno local para el paso 0; se aplica A por alcance excesivo y afirmación no verificada en el README.

## Contexto / Problema

> [!info] Situación actual
> La Organization API key solo alimentaba «Descubrir» proyectos (etiqueta) y tenía más alcance que la Project API key.

## Por qué importa

> [!warning] Impacto
> Riesgo de secretos innecesarios y README incorrecto (S6).

## Propuesta

> [!tip] Qué hicimos
> Opción A: eliminados UI, `listProjects`/`orgHeaders`, `setOrgApiKey`. Al cargar se limpian restos con `hasLegacyOrgKey` + `writeSecret("org", "")`. README y Seguridad actualizados.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Documentado: sin org key local no se verificó GET de proyecto; se eligió A por alcance y docs de Composio.
> - [x] El README no contiene afirmaciones no verificadas sobre la org key.
> - [x] N/A selector real (opción B descartada).
> - [x] Instalación con restos de org key se limpia al cargar.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Decisión A (sin org key en env para paso 0).
> - [x] Quitar clave, filas, API y migración de limpieza.
> - [x] Corregir README.es / README / Seguridad.
> - [x] Tests (`hasLegacyOrgKey`, settings-mapping, key-shape).

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [x] Probado en Obsidian: Ajustes sin Organization / Descubrir; data.json sin campos org; SecretStorage de project intacto
> - [x] Docs / changelog actualizados

## Documentación / Enlaces

> [!note] Enlaces
> - [Projects](https://docs.composio.dev/docs/projects)
> - [[Seguridad]]

## Implementación

> [!example]- Resumen
>
> ### Resumen de lo implementado
> Organization API key retirada por completo; limpieza al cargar; solo Project API key en Ajustes.
>
> ### Archivos / commits / PR
> `src/core/composio/client.ts`, `src/main.ts`, `src/ui/settings.ts`, `src/core/composio/settings/settings.ts`, `src/core/security/keys/secrets.ts`, `src/core/security/keys/key-shape.ts`, tests, README, Seguridad, release-notes.
>
> ### Decisiones y desviaciones
> Paso 0 no ejecutado (no había org key en el entorno); Option A por recomendación de la ficha.
>
> ### Pendiente / seguimiento
> Ninguno.
>
> ### Fecha de cierre y versión
> 2026-12-08 · 0.5.12
