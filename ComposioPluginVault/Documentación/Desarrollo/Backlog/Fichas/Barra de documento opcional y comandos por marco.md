---
estado: Hecho
prioridad: Media
area: Panel
tipo: Mejora
esfuerzo: M
orden: 505
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Revisar plugins para la barra y otras integraciones]]"
propuesta: P69
origen: P68; la barra propia es básica y solo hay un comando genérico de inserción
cssclasses:
  - backlog
---

# Barra de documento opcional y comandos por marco

> [!warning] Sustituida por P70
> P70 retira la barra y el ajuste `documentBar`; se conservan los comandos por marco, que ahora se inyectan en Editing Toolbar. Esta ficha queda como historial de la transición.

## Contexto / Problema

> [!info] Situación actual
> La document bar se monta siempre en notas `.md` en modo source y ofrece formato core + un botón Composio. Solo existe el comando `insert-frame`, que pide tool y tipo.
>
> Un usuario con **Editing Toolbar**, **QuickAdd**, **Commander** o el toolbar móvil no puede añadir botones como «Insertar tabla» o «Insertar formulario» sin abrir el flujo completo.

## Por qué importa

> [!warning] Impacto
> - Dos barras sticky compiten por el mismo espacio si el usuario ya tiene una toolbar.
> - La barra propia mantiene ~217 LOC de formato que otra toolbar puede cubrir mejor.
> - Sin comandos granulares, la composición con plugins externos es pobre.

## Propuesta

> [!tip] Qué haremos
> - Ajuste **Barra de documento** en Ajustes, activo por defecto. Al desactivarlo, se quitan las barras activas y no se montan.
> - Comando por tipo de marco: `table`, `list`, `form`, `value`, `fields`, `actions`, `button`, `chart`, `timeline`. Cada uno abre el selector de tool y, si la tool admite el tipo, inserta directamente; si no, avisa o deja elegir otro tipo.
> - Mantener el comando genérico `insert-frame` como está.
> - Documentar cómo añadir los comandos a Editing Toolbar, QuickAdd, Commander y el toolbar móvil.
> - Sin dependencias nuevas ni consentimiento: son comandos estándar de Obsidian.
>
> Nombres visibles: «Insertar marco: tabla», «Insertar marco: formulario», etc. El id estable puede ser `insert-frame-table`, `insert-frame-form`…

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] El ajuste oculta y muestra la barra sin reiniciar.
> - [x] Cada tipo documentado tiene su comando y solo aparece en notas editables.
> - [x] El comando preselecciona el tipo y no vuelve a preguntarlo si la tool lo admite.
> - [x] Si la tool no admite el tipo, se avisa con un mensaje claro.
> - [x] El comando genérico sigue funcionando.
> - [x] `docs/usage.md` explica la composición con toolbars externas.
> - [x] Hay tests de la lista de comandos y del ajuste.
> - [x] `bun test`, `bun run build` y `bun run lint` pasan.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Añadir `documentBar` a settings y a la UI de Ajustes.
> - [x] Resincronizar las barras al cambiar el ajuste.
> - [x] Extraer la lista de tipos insertables y generar los comandos.
> - [x] Añadir `preferredType` a `promptInsertFrame`.
> - [x] Tests y documentación.
> - [x] Probar con un comando real en la bóveda.

## Verificación

> [!success] Antes de cerrar
> - [x] Con la barra apagada no queda ningún `[data-composio-document-bar]`.
> - [x] Un comando de tipo inserta el bloque correcto.
> - [x] Una tool incompatible muestra un aviso, no un bloque roto.
> - [x] Build, lint y tests en verde.
> - [x] Release 0.5.55 publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Revisar plugins para la barra y otras integraciones|P68]] — revisión padre.
> - [[Documentación/Desarrollo/Backlog/Fichas/Document bar con más acciones de edición|P35]] — barra actual.
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Cierre 2026-12-09 — 0.5.55
> **Ajuste.** `documentBar` (true por defecto) en settings, Ajustes → Vista. Al cambiarlo se guarda y se resincronizan las barras; `refreshDocumentBars` quita o monta sin reiniciar.
>
> **Comandos.** `FRAME_COMMANDS` genera 9 comandos (`insert-frame-value`, `-fields`, `-list`, `-table`, `-chart`, `-timeline`, `-form`, `-actions`, `-button`) más el genérico `insert-frame`. `promptInsertFrame(plugin, preferredType)` preselecciona el tipo; `frameChoice` decide si insertar, ofrecer alternativas o avisar.
>
> **Prueba real.**
> - Registrados 10 comandos `composio-tools:insert-frame*`.
> - Barra: `before: true`, con `documentBar=false` → `off: false`, al reactivar → `on: true`.
> - Ejecutado `insert-frame-table`, elegida `GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER`: el editor recibió un bloque `type: table` completo.
>
> **Docs.** `docs/usage.md` explica cómo añadir los comandos a Editing Toolbar, QuickAdd, Commander o el toolbar móvil.
>
> **Verificación global.** 654 pass, 0 fail, 2 256 expectativas, 78 archivos. Build y lint en verde. `main.js` 496.4 kb.
