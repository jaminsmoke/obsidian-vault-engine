---
tags:
  - composio
  - google-tasks-tool
slug: "GOOGLETASKS_PATCH_TASK"
toolkit: "googletasks"
nombre: "Patch task"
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
  - "Patch task"
---

# Patch task

Tool `<task_id>` · escritura · Tareas.

Parte de [[Google Tasks]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada con listas y tareas de prueba el 7 de diciembre de 2026, borradas al terminar.

> [!note] Respuesta verificada
> {"task":{"due":"2026-12-15T00:00:00.000Z","etag":"\"ghJQakApI3I\"","id":"<task_id>","kind":"tasks#task","links":[],"notes":"Nota actualizada.","position":"<task_id>","selfLink"

## Formulario

```composio
type: form
tool: GOOGLETASKS_PATCH_TASK
label: "Patch task"
description: "Partially updates an existing task (identified by `task_id`) within a specific Google Task list (identified by `tasklist_id`), modifying only the provided attributes from `TaskInput` (e.g., `title`..."
submit: Ejecutar
result: notice
fields:
  - key: task_id
    label: "Task Id"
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
tool: GOOGLETASKS_PATCH_TASK
label: "Ejecutar"
args:
  tasklist_id: "<task_list_id>"
  task_id: "<task_id>"
  notes: "Nota actualizada."
```
