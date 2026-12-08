---
tags:
  - composio
  - google-tasks-tool
slug: "GOOGLETASKS_GET_TASK_LIST"
toolkit: "googletasks"
nombre: "Get task list"
familia: "Listas"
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
  - "Get task list"
---

# Get task list

Tool `<task_id>` · lectura · Listas.

Parte de [[Google Tasks]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada con listas y tareas de prueba el 7 de diciembre de 2026, borradas al terminar. Devuelve la lista envuelta en `{task_list: {...}}`.

> [!note] Respuesta verificada
> {"task_list":{"etag":"\"LdlQ9lDVOZo\"","id":"<task_id>","kind":"tasks#taskList","selfLink":"https://www.googleapis.com/tasks/v1/users/@me/lists/<task_id>","title":"Prueba Com

## Formulario

```composio
type: form
tool: GOOGLETASKS_GET_TASK_LIST
label: "Get task list"
description: "Retrieves a specific task list from the user's Google Tasks if the `tasklist_id` exists for the authenticated user."
submit: Ejecutar
result: notice
fields:
  - key: tasklist_id
    label: "Tasklist Id"
    type: text
    required: true
```

## Ejemplo

```composio
type: button
tool: GOOGLETASKS_GET_TASK_LIST
label: "Ejecutar"
args:
  tasklist_id: "<task_list_id>"
```
