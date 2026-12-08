---
tags:
  - composio
  - google-tasks-tool
slug: "GOOGLETASKS_UPDATE_TASK"
toolkit: "googletasks"
nombre: "Update task (deprecated)"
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
  - "Update task (deprecated)"
---

# Update task (deprecated)

Tool `<task_id>` · escritura · Tareas.

Parte de [[Google Tasks]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada con listas y tareas de prueba el 7 de diciembre de 2026, borradas al terminar. `status` acepta `needsAction` o `completed`; al completar se sella la fecha.

> [!note] Respuesta verificada
> {"completed":"2026-12-07T19:02:34.590Z","due":"2026-12-15T00:00:00.000Z","etag":"\"YsEpqGNOAgo\"","id":"<task_id>","kind":"tasks#task","links":[],"notes":"Nota actualizada.","position":"0

## Formulario

```composio
type: form
tool: GOOGLETASKS_UPDATE_TASK
label: "Update task (deprecated)"
description: "Deprecated: Updates a Google task with the supplied fields."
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
  - key: due
    label: "Due"
    type: text
  - key: notes
    label: "Notes"
    type: textarea
  - key: title
    label: "Title"
    type: text
  - key: status
    label: "Status"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLETASKS_UPDATE_TASK
label: "Ejecutar"
args:
  tasklist_id: "<task_list_id>"
  task_id: "<task_id>"
  title: "Tarea actualizada"
  status: "completed"
```
