---
tags:
  - composio
  - google-tasks-tool
slug: "GOOGLETASKS_UPDATE_TASK_LIST"
toolkit: "googletasks"
nombre: "Update task list"
familia: "Listas"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
  - list
  - table
bloque_incompatible:
  - chart
  - timeline
estado: "completado"
verificado: true
aliases:
  - "Update task list"
---

# Update task list

Tool `<task_id>` · escritura · Listas.

Parte de [[Google Tasks]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada con listas y tareas de prueba el 7 de diciembre de 2026, borradas al terminar.

> [!note] Respuesta verificada
> {"etag":"\"s0LLfQrfxcM\"","id":"<task_id>","kind":"tasks#taskList","selfLink":"https://www.googleapis.com/tasks/v1/users/@me/lists/<task_id>","title":"Prueba Composio — Tasks

## Formulario

```composio
type: form
tool: GOOGLETASKS_UPDATE_TASK_LIST
label: "Update task list"
description: "Updates the authenticated user's specified task list."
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
```

## Ejemplo

```composio
type: button
tool: GOOGLETASKS_UPDATE_TASK_LIST
label: "Ejecutar"
args:
  tasklist_id: "<task_list_id>"
  title: "Prueba Composio — Tasks 2"
```
