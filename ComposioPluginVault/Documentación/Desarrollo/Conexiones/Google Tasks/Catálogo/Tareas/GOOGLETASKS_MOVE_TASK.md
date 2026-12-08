---
tags:
  - composio
  - google-tasks-tool
slug: "GOOGLETASKS_MOVE_TASK"
toolkit: "googletasks"
nombre: "Move task"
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
  - "Move task"
---

# Move task

Tool `<task_id>` · escritura · Tareas.

Parte de [[Google Tasks]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada con listas y tareas de prueba el 7 de diciembre de 2026, borradas al terminar. Con `destinationTasklist` mueve la tarea a otra lista; sin él, la reordena.

> [!note] Respuesta verificada
> {"etag":"\"yg_4exaKqyM\"","id":"<task_id>","kind":"tasks#task","links":[],"position":"<task_id>","selfLink":"https://www.googleapis.com/tasks/v1/lists/<task_id>/ta

## Formulario

```composio
type: form
tool: GOOGLETASKS_MOVE_TASK
label: "Move task"
description: "Moves the specified task to another position in the task list or to a different task list."
submit: Ejecutar
result: notice
fields:
  - key: task
    label: "Task"
    type: text
    required: true
  - key: tasklist
    label: "Tasklist"
    type: text
    required: true
  - key: parent
    label: "Parent"
    type: text
  - key: previous
    label: "Previous"
    type: text
  - key: destinationTasklist
    label: "Destination Tasklist"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLETASKS_MOVE_TASK
label: "Ejecutar"
args:
  tasklist: "<task_list_id>"
  task: "<task_id>"
  destinationTasklist: "<task_list_id>"
```
