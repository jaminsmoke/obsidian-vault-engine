---
estado: Por hacer
prioridad: Alta
area: Workflows
categoria: UX/UI
tipo: Mejora
esfuerzo: L
orden: 625
creado: 2026-12-09
depende_de:
  - "[[Inspeccionar nodos y ejecuciones]]"
  - "[[Separar los formularios del inspector y conservar su edición]]"
propuesta: P93
origen: Pendiente de la ficha P84 (Inspeccionar nodos y ejecuciones, 0.5.8)
cssclasses:
  - backlog
---

# Editar los demás nodos desde el inspector

## Contexto / Problema

> [!info] Situación actual
> El inspector solo tiene formulario para el nodo `if` (`ui/inspector/forms/condition.ts`), el `dataview` y el de evento. Para `tool`, `for`, `return` y el evento manual únicamente se ve la tabla de ajustes, sin controles. Cambiar la tool, un argumento o el nombre de una salida obliga a cerrar el panel, abrir el Canvas y editar el bloque `composio-workflow` de la tarjeta a mano.
>
> `ui/inspector/forms/form.ts` ya resuelve el formulario común y `canvas/rewrite.ts` el guardado en la tarjeta. Falta la parte específica de cada tipo.

## Por qué importa

> [!warning] Impacto
> El editor de argumentos es el paso que convierte el inspector en una herramienta de trabajo. Sin él, revisar una ejecución y corregir lo que falló son dos tareas en dos sitios distintos, y el usuario toca YAML dentro de una tarjeta.

## Propuesta

> [!tip] Qué haremos
> Añadir un formulario por tipo de nodo, con la misma validación que `nodes/parse.ts` y guardado en la tarjeta:
>
> - `tool`: herramienta (selector de lectura del catálogo), argumentos clave/valor con tipo JSON y plantillas `{{input.x}}` / `{{item.y}}`, y `paginate`.
> - `for`: `path` y alias del elemento.
> - `return`: `name` y `format`.
> - Evento manual: `inputs` (nombre, tipo, valor predeterminado, `min`/`max`, `options`).
>
> Rechazar el guardado si el workflow está en marcha, como ya hace el `if`.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Los cuatro tipos de nodo se editan desde el panel sin abrir el Canvas.
> - [ ] Un valor inválido señala el campo y no guarda; el mensaje coincide con el del motor.
> - [ ] El guardado funciona con el Canvas abierto y cerrado, y no toca otras tarjetas ni las aristas.
> - [ ] Los `inputs` editados respetan los `with` de las work pages y los valores predeterminados del inicio.
> - [ ] Un nodo en marcha no se puede guardar.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Extraer la definición de campos por tipo de nodo y reutilizar el formulario común.
> - [ ] Hacer el editor de argumentos: añadir, quitar, ordenar y elegir tipo.
> - [ ] Conectar el guardado con `updateCanvasNode` y el aviso de workflow en marcha.
> - [ ] Tests del formulario, la validación y la reescritura de la tarjeta.
> - [ ] Probar en Obsidian con «Cobertura de herramientas» y «Repositories List».

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian con captura
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (argumentos y claves en la interfaz)

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/ui/inspector/forms/form.ts`, `condition.ts`, `dataview.ts` y `event.ts`.
> - `src/modules/workspaces/workflows/nodes/parse.ts` (validación y etiquetas).
> - `src/modules/workspaces/workflows/nodes/inputs.ts` (conversión de entradas).
> - `src/modules/workspaces/workflows/canvas/rewrite.ts` y `canvas/edit.ts`.
> - [[Inspeccionar nodos y ejecuciones]], [[Parametrizar workflows desde las notas]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
