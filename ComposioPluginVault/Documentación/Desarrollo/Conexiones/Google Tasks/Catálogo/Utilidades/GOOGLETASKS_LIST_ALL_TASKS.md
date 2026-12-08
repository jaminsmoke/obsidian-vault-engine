---
tags:
  - composio
  - google-tasks-tool
slug: "GOOGLETASKS_LIST_ALL_TASKS"
toolkit: "googletasks"
nombre: "List all tasks across all lists"
familia: "Utilidades"
tipo: "lectura"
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
  - "List all tasks across all lists"
---

# List all tasks across all lists

Tool `<task_id>` · lectura · Utilidades.

Parte de [[Google Tasks]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada con listas y tareas de prueba el 7 de diciembre de 2026, borradas al terminar.

> [!note] Respuesta verificada
> {"tasklists":[{"id":"<task_id>","task_count":0,"title":"Mis tareas"},{"id":"<task_id>","task_count":3,"title":"Prueba Composio — Tasks"},{"id":"<task_id>

## Formulario

```composio
type: form
tool: GOOGLETASKS_LIST_ALL_TASKS
label: "List all tasks across all lists"
description: "List tasks across the user's task lists with optional filters, annotating each returned task with its list ID and title."
submit: Ejecutar
result: notice
fields:
  - key: dueMax
    label: "Due Max"
    type: text
  - key: dueMin
    label: "Due Min"
    type: text
  - key: showHidden
    label: "Show Hidden"
    type: toggle
    default: false
  - key: updatedMin
    label: "Updated Min"
    type: text
  - key: showDeleted
    label: "Show Deleted"
    type: toggle
    default: false
  - key: completedMax
    label: "Completed Max"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLETASKS_LIST_ALL_TASKS
label: "Ejecutar"
args:
  maxResults: 50
```
