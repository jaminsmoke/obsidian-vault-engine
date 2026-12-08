---
tags:
  - composio
  - google-tasks-tool
slug: "GOOGLETASKS_INSERT_TASK"
toolkit: "googletasks"
nombre: "Insert task"
familia: "Tareas"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
bloque_incompatible:
  - chart
  - timeline
estado: "completado"
verificado: true
aliases:
  - "Insert task"
---

# Insert task

Tool `<task_id>` · escritura · Tareas.

Parte de [[Google Tasks]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada con listas y tareas de prueba el 7 de diciembre de 2026, borradas al terminar. Devuelve la tarea envuelta en `{task: {...}}`; el id está en `task.id`.

> [!note] Respuesta verificada
> {"task":{"due":"2026-12-15T00:00:00.000Z","etag":"\"SI9BWpMiZLA\"","id":"<task_id>","kind":"tasks#task","links":[],"notes":"Creada por la verificación de Composio.","position":"0000000000

## Formulario

```composio
type: form
tool: GOOGLETASKS_INSERT_TASK
label: "Insert task"
description: "Creates a task in a specified list, optionally under a parent or after a sibling in that list."
submit: Ejecutar
result: notice
fields:
  - key: title
    label: "Title"
    type: text
    required: true
  - key: tasklist_id
    label: "Tasklist Id"
    type: text
    required: true
  - key: id
    label: "Id"
    type: text
  - key: due
    label: "Due"
    type: text
  - key: etag
    label: "Etag"
    type: text
  - key: notes
    label: "Notes"
    type: textarea
```

## Ejemplo

```composio
type: button
tool: GOOGLETASKS_INSERT_TASK
label: "Ejecutar"
args:
  tasklist_id: "<task_list_id>"
  title: "Tarea de prueba"
  notes: "Creada por la verificación de Composio."
  due: "2026-12-15T00:00:00Z"
```
