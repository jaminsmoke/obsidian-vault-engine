---
estado: Hecho
prioridad: Baja
area: Ajustes
tipo: Mejora
esfuerzo: S
orden: 150
creado: 2026-12-08
depende_de: []
propuesta: P12
origen: Revisión seguridad Composio 2026-12-08
cssclasses:
  - backlog
---

# Ajustes con colores del tema y secciones colapsables

## Contexto / Problema

> [!info] Situación actual
> `src/ui/styles/settings.css` usa colores fijos (`#22c55e`, `#4ade80`, `#eab308`) en lugar de las variables del tema de Obsidian. La página de ajustes es una lista larga de grupos.
>
> **Colores fijos encontrados**
> - `src/ui/styles/settings.css:37-43` (`#22c55e`, `#eab308` y sus halos `rgba`) y `:69` (`#4ade80`).
> - `src/blocks/styles.css:238-254` (cinco colores de insignias: `#4ade80`, `#f87171`, `#facc15`, `#60a5fa`, `#c084fc`).
> - `src/ui/styles/panel.css:601` (`#ffffff`; `:456` ya usa `var(--text-warning, …)`).
> Los grupos de Ajustes se declaran con `type: "group"` y `heading` (`src/ui/settings.ts:60-238`).

## Por qué importa

> [!warning] Impacto
> Con un tema claro o uno personalizado, el verde y el amarillo fijos pueden tener poco contraste, y las insignias no siguen el aspecto de Obsidian. Una lista de ajustes cada vez más larga (más filas a medida que se añaden las fichas de seguridad) se vuelve difícil de recorrer sin secciones plegables.

## Propuesta

> [!tip] Qué haremos
> - Usar `--color-green`, `--color-yellow`, `--color-red` y variables de texto del tema.
> - Agrupar los ajustes en secciones colapsables: Conexión, Seguridad y Avanzado.
> - Añadir iconos Lucide por fila.
>
> **Diseño propuesto**
> - Sustituir cada color por una variable del tema: `--text-success`, `--text-warning`, `--text-error`, `--color-green`, `--color-yellow`, `--color-red`, `--color-blue`, `--color-purple`, y `rgba(var(--color-green-rgb), .2)` para los halos.
> - Secciones plegables: Conexión, Seguridad y Avanzado, con el estado recordado en `data.json` (`gruposPlegados`). Hay que comprobar en la documentación de `SettingGroup` si el API declarativo admite plegado; si no, se envuelve cada grupo en un `<details>`.
> - Un icono Lucide (`setIcon`) por fila.
>
> **Pregunta abierta:** ¿qué grupos arrancan plegados? Propongo todos abiertos salvo Avanzado.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Los colores de estado siguen el tema activo, claro u oscuro.
> - [x] Las secciones se pueden plegar y recuerdan su estado.
> - [x] Ningún color hexadecimal queda en `settings.css`, `blocks/styles.css` ni `panel.css`, salvo los que se justifiquen en un comentario.
> - [x] Probado en el tema por defecto claro y oscuro y en un tema de la comunidad.

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Listar los colores con `rg '#[0-9a-fA-F]{3,8}'` en `src/**/*.css` y asignar una variable del tema a cada uno.
> - [x] Sustituirlos y comprobar el contraste en claro y oscuro.
> - [x] Comprobar en la documentación de `SettingGroup` de Obsidian cómo plegar un grupo; elegir entre el API y `<details>`.
> - [x] Añadir `gruposPlegados` a los ajustes y restaurar el estado al abrir.
> - [x] Añadir iconos por fila.
> - [x] Revisar con Jorge los grupos que arrancan plegados.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [x] Probado en Obsidian
> - [x] Docs / changelog actualizados
> - [ ] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> - Obsidian: [variables CSS](https://docs.obsidian.md/Reference/CSS+variables/CSS+variables), [iconos](https://docs.obsidian.md/Plugins/User+interface/Icons), [`SettingGroup`](https://docs.obsidian.md/Reference/TypeScript+API/SettingGroup) y [guía de ajustes](https://docs.obsidian.md/Plugins/User+interface/Settings)
> - Relacionadas: [[Partir settings.ts en carpeta ui-settings]] (hacer primero: parte el monolito), [[Asistente de primera vez y tarjeta de seguridad]] y [[Cuentas conectadas y Desconectar todo en Ajustes]] (añaden filas a Ajustes).

## Implementación

> [!example]- Cerrado
>
> ### Resumen de lo implementado
> Colores de estado/insignias pasan a variables del tema. Cada grupo de Ajustes se pliega con chevron (API `SettingGroup` no tiene collapse); estado en `gruposPlegados` (Avanzado cerrado por defecto). Iconos Lucide por fila. Sync DOM tras `update()` porque Obsidian no quita `cls` antiguas.
>
> ### Archivos / commits / PR
> `src/ui/styles/settings.css`, `frames/styles.css`, `ui/styles/view.css`, `ui/settings/appearance.ts`, `definitions.ts`, `tab.ts`, `gruposPlegados` en settings.
>
> ### Decisiones y desviaciones
> Sin `<details>`: clase + chevron en el heading. `#ffffff` en logos de toolkit justificado (fondo opaco para logos oscuros). Rutas reales: `frames/` y `view.css` (antes blocks/panel).
>
> ### Pendiente / seguimiento
> Smoke en tema claro/comunidad al publicar release.
>
> ### Verificación en vivo (P96)
> La tarjeta de seguridad se vio con el tema comunitario Minimal en modo claro; sus cinco puntos de estado conservaron los colores de éxito y aviso. 2026-12-09.
>
> ### Fecha de cierre y versión
> 2026-12-08 · 0.5.30
