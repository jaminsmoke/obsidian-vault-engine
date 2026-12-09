---
estado: Por hacer
prioridad: Media
area: Panel
tipo: Mejora
esfuerzo: M
orden: 505
creado: 2026-12-09
depende_de:
  - "[[Revisar plugins para la barra y otras integraciones]]"
propuesta: P69
origen: P68; la barra propia es básica y solo hay un comando genérico de inserción
cssclasses:
  - backlog
---

# Barra de documento opcional y comandos por marco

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
> - [ ] El ajuste oculta y muestra la barra sin reiniciar.
> - [ ] Cada tipo documentado tiene su comando y solo aparece en notas editables.
> - [ ] El comando preselecciona el tipo y no vuelve a preguntarlo si la tool lo admite.
> - [ ] Si la tool no admite el tipo, se avisa con un mensaje claro.
> - [ ] El comando genérico sigue funcionando.
> - [ ] `docs/usage.md` explica la composición con toolbars externas.
> - [ ] Hay tests de la lista de comandos y del ajuste.
> - [ ] `bun test`, `bun run build` y `bun run lint` pasan.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Añadir `documentBar` a settings y a la UI de Ajustes.
> - [ ] Resincronizar las barras al cambiar el ajuste.
> - [ ] Extraer la lista de tipos insertables y generar los comandos.
> - [ ] Añadir `preferredType` a `promptInsertFrame`.
> - [ ] Tests y documentación.
> - [ ] Probar con Editing Toolbar o QuickAdd en la bóveda.

## Verificación

> [!success] Antes de cerrar
> - [ ] Con la barra apagada no queda ningún `[data-composio-document-bar]`.
> - [ ] Un comando de tipo inserta el bloque correcto.
> - [ ] Una tool incompatible muestra un aviso, no un bloque roto.
> - [ ] Build, lint y tests en verde.
> - [ ] Release 0.5.55 publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Revisar plugins para la barra y otras integraciones|P68]] — revisión padre.
> - [[Documentación/Desarrollo/Backlog/Fichas/Document bar con más acciones de edición|P35]] — barra actual.
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
