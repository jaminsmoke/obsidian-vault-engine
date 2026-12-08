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
> **Fase 0 cerrada** (convención + `max-lines` en aviso). Siguiente: fase 1 — extraer de `base.ts` / `panel.ts` sin cambiar comportamiento. i18n = fase 2.

## Contexto / Problema

> [!info] Situación actual
> `src/blocks/base.ts` (~1.4k líneas) y `src/ui/panel.ts` (~1.3k) concentran gran parte de la lógica. También pesan `main.ts` (~840) y `settings.ts` (~680). La interfaz está solo en español. El árbol de `src/` ha crecido (workflows/workspace, workpage, …) y ya tiene convención documentada en [[Documentación/Desarrollo|Desarrollo]].
>
> **Excedentes del tope (800, sin blancos/comentarios):** `blocks/base.ts`, `ui/panel.ts`, `main.ts`. El resto de `src/` está por debajo.

## Por qué importa

> [!warning] Impacto
> Cada feature choca en los mismos archivos; las reviews son pesadas. Sin estructura y naming claros, Workspaces/work pages seguirán amontonando deuda. Sin i18n, el directorio de la comunidad no puede ofrecer inglés.

## Propuesta

> [!tip] Qué haremos
>
> ### Fase 0 — Convención ✅
> Documentada en [[Documentación/Desarrollo|Desarrollo]] (§ Código). Decisiones cerradas:
> - **Tope:** 800 líneas (`max-lines`, `skipBlankLines` + `skipComments`). Hoy **warn**; **error** al cerrar el ítem.
> - **Naming:** kebab-case en archivos/carpetas; PascalCase clases; camelCase funciones/vars.
> - **Árbol objetivo:** `api/`, `blocks/{render,form}/`, `lib/`, `ui/panel/`, `workflows/…`, `i18n/` (fase 2).
> - **Idioma (fase 2):** default = locale de Obsidian (`getLanguage()`), respaldo `en`.
>
> ### Fase 1 — Reparto sin cambiar comportamiento
> - Extraer de `base.ts`: `blocks/render/*`, `blocks/form/*`, `blocks/values.ts`.
> - Extraer de `panel.ts`: `ui/panel/tools.ts`, `detail.ts`, `connections.ts` (o equivalente kebab).
> - Si siguen por encima del tope: recortar `main.ts` / `settings.ts` en módulos claros (sin feature creep).
> - Tests en verde en cada extracción; commits pequeños.
>
> ### Fase 2 — i18n
> - `src/i18n/es.ts` + `en.ts`, `t(clave)`, idioma vía `getLanguage()` de Obsidian (respaldo `en`).

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Convención de carpetas/naming documentada (fase 0)
> - [ ] Convención aplicada en lo tocado (fase 1+)
> - [ ] Ningún archivo de `src` supera el límite acordado (salvo exclusiones explícitas y mínimas)
> - [ ] Tests del repo en verde
> - [ ] Interfaz puede mostrarse en inglés (fase 2)
> - [ ] ESLint `max-lines` en error en CI
> - [ ] Comportamiento panel/bloques sin regresiones (tests + humo en Obsidian)

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Cerrar fase 0 (límite + árbol + naming)
> - [x] `max-lines` en aviso (`eslint.config.mjs`)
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
> [[Documentación/Desarrollo|Desarrollo]] — árbol objetivo, naming y tope
>
> - Obsidian: [guía de plugins](https://docs.obsidian.md/Plugins/Releasing/Plugin+guidelines)
> - ESLint: [`max-lines`](https://eslint.org/docs/latest/rules/max-lines)
> - Relacionadas: [[Modo seguro para bloques en notas no confiables]], [[Registrar un log de ejecuciones en memoria]], [[Asistente de primera vez y tarjeta de seguridad]]

## Implementación

> [!example]- Fase 0 (2026-12-08)
>
> ### Resumen de lo implementado
> Convención documentada; `max-lines` 800 en *warn*. Sin extracciones aún.
>
> ### Archivos / commits / PR
> - `eslint.config.mjs` — regla `max-lines`
> - `Documentación/Desarrollo.md` — árbol / naming / tope
> - Esta ficha — decisiones cerradas
>
> ### Decisiones y desviaciones
> - 800 líneas; skip blancos y comentarios.
> - i18n: locale Obsidian → `en`.
> - Naming: kebab-case (alineado a `settings-mapping.ts`, `safe-mode.ts`).
>
> ### Pendiente / seguimiento
> Fase 1: partir `base.ts` y `panel.ts`.
>
> ### Fecha de cierre y versión
> Fase 0: 2026-12-08 (sin bump de versión; solo docs + lint).
