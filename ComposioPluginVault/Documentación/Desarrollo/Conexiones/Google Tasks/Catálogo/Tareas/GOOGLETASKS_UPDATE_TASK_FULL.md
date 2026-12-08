---
tags:
  - composio
  - google-tasks-tool
slug: "GOOGLETASKS_UPDATE_TASK_FULL"
toolkit: "googletasks"
nombre: "Update task (full replacement)"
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
  - "Update task (full replacement)"
---

# Update task (full replacement)

Tool `<task_id>` · escritura · Tareas.

Parte de [[Google Tasks]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada con listas y tareas de prueba el 7 de diciembre de 2026, borradas al terminar.

> [!note] Respuesta verificada
> {"etag":"\"stadWQg2zdc\"","id":"<task_id>","kind":"tasks#task","links":[],"position":"<task_id>","selfLink":"https://www.googleapis.com/tasks/v1/lists/<task_id>/ta

## Formulario

```composio
type: form
tool: GOOGLETASKS_UPDATE_TASK_FULL
label: "Update task (full replacement)"
description: "Tool to fully replace an existing Google Task using PUT method."
submit: Ejecutar
result: notice
fields:
  - key: id
    label: "Id"
    type: text
    required: true
  - key: title
    label: "Title"
    type: text
    required: true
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
  - key: etag
    label: "Etag"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLETASKS_UPDATE_TASK_FULL
label: "Ejecutar"
args:
  tasklist_id: "<task_list_id>"
  task_id: "<task_id>"
  id: "<task_id>"
  title: "Tarea completa"
  status: "needsAction"
```
