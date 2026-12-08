---
estado: Por hacer
prioridad: Baja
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

## Contexto / Problema

> [!info] Situación actual
> `src/blocks/base.ts` (unos 52 KB) y `src/ui/panel.ts` (unos 54 KB) concentran gran parte de la lógica de bloques y panel. La interfaz está solo en español.
>
> **Estado del código** (líneas actuales)
> - `src/blocks/base.ts`: 1.450 líneas, con una sola clase abstracta `BaseComposioBlock` (`:54`) que mezcla cinco responsabilidades: carga (`loadValue`, `loadList`, `loadFields`, `:129-331`), dibujo de colecciones (`renderFields`, `renderListData`, `renderTimelineData`, `renderChartData`, `renderTableData`, `:332-738`), valores (`renderValue`, `:739-889`), acciones y formularios (`:890-1357`) y variables (`:1358-1450`).
> - `src/ui/panel.ts`: 1.421 líneas con `ComposioView`, donde `renderField` ocupa unas 350 líneas (`:622-973`) y `renderConnections` unas 235 (`:974-1210`).
> - `src/main.ts` (746) y `src/ui/settings.ts` (525) también son grandes. Hay unos 35 textos literales en español solo en `settings.ts`.

## Por qué importa

> [!warning] Impacto
> Los dos archivos son los que más se tocan (cada ficha de seguridad y de ajustes los modifica), así que cada cambio nuevo choca con otro y es más difícil de revisar. Sin textos externalizados, el plugin no puede mostrarse en inglés en el directorio de la comunidad.

## Propuesta

> [!tip] Qué haremos
> - Dividir `base.ts` por tipo de bloque y `panel.ts` por pestaña o responsabilidad, manteniendo los tests.
> - Extraer los textos de la interfaz a un módulo de idiomas (es/en) para el directorio de la comunidad.
>
> **Diseño propuesto**
> - **Fase 1, reparto por responsabilidad** (sin cambiar el comportamiento): extraer de `base.ts` funciones que reciban un contexto, empezando por las puras con tests: `blocks/render/*.ts` (campos, lista, línea de tiempo, gráfico, tabla), `blocks/form/*.ts` (formularios y acciones) y `blocks/variables.ts`. De `panel.ts`: `ui/panel/tools.ts`, `ui/panel/detail.ts`, `ui/panel/connections.ts`.
> - **Fase 2, i18n:** `src/i18n/es.ts` y `en.ts` con `t(clave, variables)`, idioma elegido con `getLanguage()` de Obsidian y respaldo en inglés.
> - **Candado:** regla ESLint `max-lines` en `eslint.config.mjs` para que no vuelvan a crecer.
> - Se hace después de [[Modo seguro para bloques en notas no confiables]], que modifica `base.ts`, y con las demás ramas que toquen estos archivos paradas para evitar conflictos.
>
> **Pregunta abierta:** ¿el idioma por defecto es español, o sigue el de Obsidian con inglés como respaldo? Propongo seguir el de Obsidian.
>
> **Pregunta abierta:** ¿qué tamaño máximo por archivo se fija (800 líneas, como sugiere el criterio)?

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Ningún archivo de `src` supera un tamaño acordado (por ejemplo 800 líneas).
> - [ ] Los 119 tests siguen pasando.
> - [ ] La interfaz puede mostrarse en inglés.
> - [ ] ESLint (`max-lines`) falla en CI si un archivo de `src` supera el límite acordado.
> - [ ] El comportamiento del panel y de los bloques no cambia tras la fase 1 (mismos tests, y revisión visual a mano).

## Plan / Tareas

> [!abstract] Pasos
> <!-- Pasos de implementación, en orden. -->
>
> - [ ] Esperar a [[Modo seguro para bloques en notas no confiables]] y acordar una ventana sin otros cambios en `base.ts` y `panel.ts`.
> - [ ] Fijar el límite de líneas y activar `max-lines` en modo aviso en `eslint.config.mjs`.
> - [ ] Extraer el bloque de variables y los renders de colecciones de `base.ts`, con tests, uno por commit.
> - [ ] Extraer formularios y acciones de `base.ts`.
> - [ ] Partir `panel.ts` por pestañas (herramientas, detalle, conexiones).
> - [ ] Crear `src/i18n` y mover los textos de `settings.ts`, y después los del resto.
> - [ ] Pasar `max-lines` a error y comprobar el CI.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> **Depende de:** [[Modo seguro para bloques en notas no confiables]]
>
> - Obsidian: [guía de plugins](https://docs.obsidian.md/Plugins/Releasing/Plugin+guidelines)
> - ESLint: [`max-lines`](https://eslint.org/docs/latest/rules/max-lines)
> - [[Desarrollo]]
> - Relacionadas: las fichas que más tocan estos archivos: [[Modo seguro para bloques en notas no confiables]], [[Registrar un log de ejecuciones en memoria]] y [[Asistente de primera vez y tarjeta de seguridad]].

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
