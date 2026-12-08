---
tags:
  - composio
  - google-tasks-tool
slug: "GOOGLETASKS_GET_TASK"
toolkit: "googletasks"
nombre: "Get task"
familia: "Tareas"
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
  - "Get task"
---

# Get task

Tool `<task_id>` · lectura · Tareas.

Parte de [[Google Tasks]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada con listas y tareas de prueba el 7 de diciembre de 2026, borradas al terminar.

> [!note] Respuesta verificada
> {"task":{"due":"2026-12-15T00:00:00.000Z","etag":"\"SI9BWpMiZLA\"","id":"<task_id>","kind":"tasks#task","links":[],"notes":"Creada por la verificación de Composio.","position":"0000000000

## Formulario

```composio
type: form
tool: GOOGLETASKS_GET_TASK
label: "Get task"
description: "Retrieve a specific Google Task."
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
```

## Ejemplo

```composio
type: button
tool: GOOGLETASKS_GET_TASK
label: "Ejecutar"
args:
  tasklist_id: "<task_list_id>"
  task_id: "<task_id>"
```
