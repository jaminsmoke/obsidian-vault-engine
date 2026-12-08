---
estado: En curso
prioridad: Alta
area: Desarrollo
tipo: Deuda técnica
esfuerzo: L
orden: 190
creado: 2026-12-08
depende_de:
  - "[[Modo seguro para bloques en notas no confiables]]"
propuesta: P16
origen: Revisión seguridad Composio 2026-12-08
cssclasses:
  - backlog
---

# Partir los monolitos base.ts y panel.ts e internacionalizar

> [!note] En curso 2026-12-08
> **Fases 0, 1 y 2 implementadas** (convención, reparto sin cambiar comportamiento e i18n es/en). `max-lines` ya está en error. Queda solo el humo en Obsidian y traducir los mensajes de validación del motor de workflows.

## Contexto / Problema

> [!info] Situación actual
> Los monolitos de bloques y panel ya están partidos. `src/` respeta el tope de 800 (`max-lines` en *error* sin fallos). La interfaz ya se muestra en español o inglés según el idioma de Obsidian (fase 2).

## Por qué importa

> [!warning] Impacto
> Cada feature choca en los mismos archivos; las reviews son pesadas. Sin i18n, el directorio de la comunidad no puede ofrecer inglés.

## Propuesta

> [!tip] Qué haremos
>
> ### Fase 0 — Convención ✅
> Documentada en [[Documentación/Desarrollo|Desarrollo]] (§ Código).
>
> ### Fase 1 — Reparto sin cambiar comportamiento ✅
> - `blocks/base.ts` (~200) + `load/`, `render/`, `form/`, `resolve.ts`.
> - `ui/panel.ts` (~310) + `panel/{helpers,tools,detail,connections}.ts`.
> - `main.ts` bajo el tope vía `lib/default-settings.ts`.
> - Convención: funciones con `this: Host` asignadas como campos de clase.
>
> ### Fase 2 — i18n ✅
> - `src/i18n/es.ts` + `en.ts`, `t(clave, vars)`, idioma vía `getLanguage()` de Obsidian (respaldo `en`; solo `es` y `en`).
> - Migrados: errores de Composio, modales, panel (herramientas, detalle, conexiones), bloques, ajustes, avisos de `main.ts`, comandos y UI de workflows (tarjeta, inspector, salida, Workspaces).

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Convención de carpetas/naming documentada (fase 0)
> - [x] Convención aplicada en lo tocado (fase 1)
> - [x] Ningún archivo de `src` supera el límite acordado
> - [x] Tests del repo en verde (fase 1)
> - [x] Interfaz puede mostrarse en inglés (fase 2)
> - [x] ESLint `max-lines` en error en CI
> - [ ] Comportamiento panel/bloques sin regresiones (humo en Obsidian)

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Cerrar fase 0 (límite + árbol + naming)
> - [x] `max-lines` en aviso (`eslint.config.mjs`)
> - [x] Extraer renders/valores de `base.ts`
> - [x] Extraer formularios/acciones de `base.ts`
> - [x] Partir `panel.ts`
> - [x] Ajustar `main` si sigue por encima del tope
> - [x] i18n es/en
> - [x] `max-lines` a error + CI
> - [ ] Traducir los errores de validación del motor de workflows (`nodes/`, `engine/`, `canvas/format|graph`, `storage/`, `*/format.ts`)

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan (`bun test`, incluye `test/i18n.test.ts`)
> - [x] Build OK (`npm run build`)
> - [x] Lint OK (`npm run lint`, `max-lines` en error)
> - [ ] Probado en Obsidian (humo en español e inglés: cambiar el idioma de Obsidian y reabrir panel, ajustes y un bloque)
> - [x] Docs (`Desarrollo.md` menciona `src/i18n/`); changelog pendiente al publicar versión
> - [ ] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> [[Revisión masiva de documentación]] (pase de docs del vault; complementary)
> [[Documentación/Desarrollo|Desarrollo]] — árbol objetivo, naming y tope
>
> - Obsidian: [guía de plugins](https://docs.obsidian.md/Plugins/Releasing/Plugin+guidelines)
> - ESLint: [`max-lines`](https://eslint.org/docs/latest/rules/max-lines)
> - Relacionadas: [[Modo seguro para bloques en notas no confiables]], [[Registrar un log de ejecuciones en memoria]], [[Asistente de primera vez y tarjeta de seguridad]]

## Implementación

> [!example]- Fase 0 (2026-12-08)
>
> Convención documentada; `max-lines` 800 en *warn*.

> [!example]- Fase 1 (2026-12-08)
>
> ### Resumen de lo implementado
> Partidos `base.ts` y `panel.ts` sin cambiar comportamiento; `main.ts` bajo el tope.
>
> ### Archivos / commits / PR
> - `src/blocks/{base,resolve,load/*,render/*,form/*}.ts`
> - `src/ui/panel.ts` + `src/ui/panel/{helpers,tools,detail,connections}.ts`
> - `src/lib/default-settings.ts`
>
> ### Decisiones y desviaciones
> - No se usó `blocks/values.ts` para loaders (ya existe `ValuesBlock`); loaders en `blocks/load/`.
> - Helpers de cuentas del panel en `connections.ts` (compartidos con detail/tools).
> - Campos `private` → `protected` donde hacen falta los módulos con `this: Host`.
>
> ### Pendiente / seguimiento
> Fase 2 i18n; `max-lines` → error; humo en Obsidian.
>
> ### Fecha de cierre y versión
> Fase 1: 2026-12-08 (sin bump; refactor interno).

> [!example]- Fase 2 (2026-12-08)
>
> ### Resumen de lo implementado
> Catálogos `en`/`es` con las mismas claves (`Record<MessageKey, string>`), `t()` con variables `{nombre}`, idioma desde `getLanguage()` de Obsidian (inyectado desde `main.ts` con `setLanguageProvider`, para que los módulos puros y los tests no importen `obsidian`). `max-lines` pasa a error.
>
> ### Archivos / commits / PR
> - `src/i18n/{en,es,index}.ts`, `test/i18n.test.ts`
> - Migrados `lib/errors`, `lib/{scoped-key,key-shape,settings-mapping,secure,secrets}`, `api/composio`, `main`, `ui/{modals,panel,settings}` + `ui/panel/*`, `blocks/**`, `workflows/{ui,canvas/commands,workspace,workpage/view}` y los errores de Canvas/controlador que salen en avisos.
> - Tests con texto en español envueltos en `withLocale("es", …)`.
>
> ### Decisiones y desviaciones
> - Los títulos/ayudas de `nodeLibrary` y las etiquetas de operadores `if` son *getters* para que sigan el idioma activo.
> - Sin traducir a propósito: contenido de notas generado (`lib/snippet.ts`), familias funcionales (`lib/tool-groups.ts`, ligadas al catálogo), formato de fechas/números (`es-ES` fijo) y los mensajes de validación del motor de workflows (`nodes/`, `engine/`, `canvas/{format,graph}`, `storage/`, `*/format.ts`, `ui/config.ts`).
> - `locator.ts` detecta un error de `format.ts` por su texto («grafo válido»); no se tradujo para no romper esa comparación.
>
> ### Pendiente / seguimiento
> Humo en Obsidian (ES/EN) y traducir los errores de validación del motor.
>
> ### Fecha de cierre y versión
> Fase 2: 2026-12-08 (sin bump de versión).
