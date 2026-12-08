---
tags:
  - composio
  - google-tasks-tool
slug: "GOOGLETASKS_CREATE_TASK_LIST"
toolkit: "googletasks"
nombre: "Create a task list"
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
  - "Create a task list"
---

# Create a task list

Tool `<task_id>` · escritura · Listas.

Parte de [[Google Tasks]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada con listas y tareas de prueba el 7 de diciembre de 2026, borradas al terminar.

> [!note] Respuesta verificada
> {"etag":"\"jnlsx_oTVYk\"","id":"<task_id>","kind":"tasks#taskList","selfLink":"https://www.googleapis.com/tasks/v1/users/@me/lists/<task_id>","title":"Prueba Composio — Desti

## Formulario

```composio
type: form
tool: GOOGLETASKS_CREATE_TASK_LIST
label: "Create a task list"
description: "Creates a new task list with the specified title and returns its details, including its ID for use in task operations."
submit: Ejecutar
result: notice
fields:
  - key: tasklist_title
    label: "Tasklist Title"
    type: text
    required: true
```

## Ejemplo

```composio
type: button
tool: GOOGLETASKS_CREATE_TASK_LIST
label: "Ejecutar"
args:
  tasklist_title: "Prueba Composio — Destino"
```
