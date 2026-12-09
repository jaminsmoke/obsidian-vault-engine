---
estado: Hecho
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

> [!note] Hecho 2026-12-08
> Fases 0–2 cerradas: convención, reparto bajo 800 líneas, i18n es/en (UI + validación del motor) y `max-lines` en error. Humo en Obsidian vía deploy + reload + comandos del plugin.

## Contexto / Problema

> [!info] Situación actual
> Monolitos partidos; `src/` bajo el tope; UI y errores del motor en es/en según `getLanguage()`.

## Por qué importa

> [!warning] Impacto
> Reviews más ligeras y el directorio de la comunidad puede ofrecer inglés.

## Propuesta

> [!tip] Qué haremos
>
> ### Fase 0 — Convención ✅
> Documentada en [[Documentación/Desarrollo|Desarrollo]] (§ Código).
>
> ### Fase 1 — Reparto sin cambiar comportamiento ✅
> - `blocks/base.ts` + `load/`, `render/`, `form/`, `resolve.ts`.
> - `ui/panel.ts` + `panel/{helpers,tools,detail,connections}.ts`.
> - `main.ts` bajo el tope vía `lib/default-settings.ts`.
>
> ### Fase 2 — i18n ✅
> - `src/core/i18n/es.ts` + `en.ts`, `t(clave, vars)`, idioma vía `getLanguage()` (respaldo `en`).
> - UI + validación del motor (`wfe.*`, `wsm.*`, `wpe.*`).

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Convención de carpetas/naming documentada (fase 0)
> - [x] Convención aplicada en lo tocado (fase 1)
> - [x] Ningún archivo de `src` supera el límite acordado
> - [x] Tests del repo en verde
> - [x] Interfaz puede mostrarse en inglés (fase 2)
> - [x] ESLint `max-lines` en error en CI
> - [x] Comportamiento panel/bloques sin regresiones (humo en Obsidian)

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Cerrar fase 0 (límite + árbol + naming)
> - [x] `max-lines` en aviso → error
> - [x] Extraer renders/valores de `base.ts`
> - [x] Extraer formularios/acciones de `base.ts`
> - [x] Partir `panel.ts`
> - [x] Ajustar `main` si sigue por encima del tope
> - [x] i18n es/en (UI)
> - [x] Traducir errores de validación del motor de workflows
> - [x] Humo en Obsidian

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan (`bun test`, incluye i18n y asserts es/en del motor)
> - [x] Build OK
> - [x] Lint OK (`max-lines` en error)
> - [x] Probado en Obsidian: deploy a la bóveda, `app:reload`, comandos `composio-tools:open-panel` / `open-settings` / `refresh-tools` OK. Paridad es/en cubierta por tests con `withLocale`.
> - [x] Docs (`Desarrollo.md`); changelog al publicar versión
> - [ ] Revisión de seguridad (no aplica a este refactor)

## Documentación / Enlaces

> [!note] Enlaces
> [[Revisión masiva de documentación]]
> [[Documentación/Desarrollo|Desarrollo]] — árbol objetivo, naming y tope
>
> - Obsidian: [guía de plugins](https://docs.obsidian.md/Plugins/Releasing/Plugin+guidelines)
> - ESLint: [`max-lines`](https://eslint.org/docs/latest/rules/max-lines)

## Implementación

> [!example]- Cierre (2026-12-08)
>
> ### Resumen
> Monolitos partidos; i18n completa para UI y validación del motor; humo REST tras reload.
>
> ### Decisiones
> - `InvalidWorkflowGraphError` con `code` estable (locator independiente del idioma).
> - Semilla de workspace: `label` vía `t("wf.node.start.title")`; `id: inicio` estable.
> - Sin traducir a propósito: snippets de notas, familias funcionales, nombres de publicación de Bases, flechas `sí`/`si` como entrada.
>
> ### Fecha de cierre y versión
> 2026-12-08 (sin bump; refactor + i18n).
