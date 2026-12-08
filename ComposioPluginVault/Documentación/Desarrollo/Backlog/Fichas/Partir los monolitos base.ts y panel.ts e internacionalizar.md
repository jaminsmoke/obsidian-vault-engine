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
> Desbloqueado ([[Modo seguro para bloques en notas no confiables|modo seguro]] ya Hecho). Prioridad alta **antes** de seguir metiendo features: organizar `src/` en subcarpetas con naming coherente, partir monolitos y dejar candado de tamaño. La i18n sigue siendo fase 2 del mismo ítem.

## Contexto / Problema

> [!info] Situación actual
> `src/blocks/base.ts` (~52 KB) y `src/ui/panel.ts` (~53 KB) concentran gran parte de la lógica. También pesan `main.ts` y `settings.ts`. La interfaz está solo en español. El árbol de `src/` ha crecido (workflows/workspace, workpage, …) sin una convención de carpetas/nombres revisada de punta a punta.
>
> **Estado del código** (aprox.)
> - `src/blocks/base.ts`: ~1.450 líneas — `BaseComposioBlock` mezcla carga, renders de colección, valores, formularios/acciones y variables.
> - `src/ui/panel.ts`: ~1.400 líneas — `ComposioView` con `renderField` / `renderConnections` enormes.
> - `src/main.ts` y `src/ui/settings.ts` también grandes.

## Por qué importa

> [!warning] Impacto
> Cada feature choca en los mismos archivos; las reviews son pesadas. Sin estructura y naming claros, Workspaces/work pages seguirán amontonando deuda. Sin i18n, el directorio de la comunidad no puede ofrecer inglés.

## Propuesta

> [!tip] Qué haremos
>
> ### Fase 0 — Convención (rápida, documentada en el ítem)
> - Árbol objetivo bajo `src/` (p. ej. `blocks/`, `ui/panel/`, `workflows/…`, `lib/`, `api/`, `i18n/`).
> - Naming: archivos `kebab` o `camel` según lo ya usado en el repo; **una** convención y adherencia al partir.
> - Límite de líneas acordado (propuesta: **800**) y ESLint `max-lines` (aviso → error).
>
> ### Fase 1 — Reparto sin cambiar comportamiento
> - Extraer de `base.ts`: `blocks/render/*`, `blocks/form/*`, `blocks/values.ts` (o nombres alineados a la convención).
> - Extraer de `panel.ts`: `ui/panel/tools.ts`, `detail.ts`, `connections.ts` (o equivalente).
> - Si cabe en el mismo esfuerzo: recortar `main.ts` / `settings.ts` en módulos claros (sin feature creep).
> - Tests en verde en cada extracción; commits pequeños.
>
> ### Fase 2 — i18n
> - `src/i18n/es.ts` + `en.ts`, `t(clave)`, idioma vía `getLanguage()` de Obsidian (respaldo en).
>
> **Pregunta abierta (cerrar al arrancar fase 0):** ¿800 líneas como tope duro? ¿Default de idioma = locale de Obsidian?

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Convención de carpetas/naming documentada y aplicada en lo tocado
> - [ ] Ningún archivo de `src` supera el límite acordado (salvo exclusiones explícitas y mínimas)
> - [ ] Tests del repo en verde
> - [ ] Interfaz puede mostrarse en inglés (fase 2)
> - [ ] ESLint `max-lines` en error en CI
> - [ ] Comportamiento panel/bloques sin regresiones (tests + humo en Obsidian)

## Plan / Tareas

> [!abstract] Pasos
>
> - [ ] Cerrar fase 0 (límite + árbol + naming)
> - [ ] `max-lines` en aviso
> - [ ] Extraer renders/valores de `base.ts`
> - [ ] Extraer formularios/acciones de `base.ts`
> - [ ] Partir `panel.ts`
> - [ ] Ajustar `main` / `settings` si siguen por encima del tope
> - [ ] i18n es/en
> - [ ] `max-lines` a error + CI

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian
> - [ ] Docs / changelog
> - [ ] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> [[Revisión masiva de documentación]] (pase de docs del vault; complementary)
>
> - Obsidian: [guía de plugins](https://docs.obsidian.md/Plugins/Releasing/Plugin+guidelines)
> - ESLint: [`max-lines`](https://eslint.org/docs/latest/rules/max-lines)
> - Relacionadas: [[Modo seguro para bloques en notas no confiables]], [[Registrar un log de ejecuciones en memoria]], [[Asistente de primera vez y tarjeta de seguridad]]

## Implementación

> [!example]- Rellenar al terminar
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
