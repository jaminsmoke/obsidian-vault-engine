---
tags:
  - composio
  - google-tasks-tool
slug: "GOOGLETASKS_LIST_TASKS"
toolkit: "googletasks"
nombre: "List tasks"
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
  - "List tasks"
---

# List tasks

Tool `<task_id>` · lectura · Tareas.

Parte de [[Google Tasks]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada con listas y tareas de prueba el 7 de diciembre de 2026, borradas al terminar. Devuelve `{tasks: [...]}`; `CLEAR_TASKS` solo borra las completadas.

> [!note] Respuesta verificada
> {"nextPageToken":null,"tasks":[{"due":"2026-12-15T00:00:00.000Z","etag":"\"smx92NfhdlA\"","id":"<task_id>","kind":"tasks#task","links":[],"notes":"Creada por la verificación de Composio."

## Formulario

```composio
type: form
tool: GOOGLETASKS_LIST_TASKS
label: "List tasks"
description: "Retrieves tasks from a Google Tasks list with optional date, status, and pagination filters; date inputs can use human-readable formats, and a completion range forces an explicit false showComplete..."
submit: Ejecutar
result: notice
fields:
  - key: tasklist_id
    label: "Tasklist Id"
    type: text
    required: true
  - key: dueMax
    label: "Due Max"
    type: text
  - key: dueMin
    label: "Due Min"
    type: text
  - key: pageToken
    label: "Page Token"
    type: text
  - key: maxResults
    label: "Max Results"
    type: number
  - key: showHidden
    label: "Show Hidden"
    type: toggle
```

## Ejemplo

```composio
type: button
tool: GOOGLETASKS_LIST_TASKS
label: "Ejecutar"
args:
  tasklist_id: "<task_list_id>"
  maxResults: 50
```
