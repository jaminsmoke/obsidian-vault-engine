---
tags:
  - composio
  - google-tasks-tool
slug: "GOOGLETASKS_LIST_TASK_LISTS"
toolkit: "googletasks"
nombre: "List task lists"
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
  - "List task lists"
---

# List task lists

Tool `<task_id>` · lectura · Listas.

Parte de [[Google Tasks]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada con listas y tareas de prueba el 7 de diciembre de 2026, borradas al terminar.

> [!note] Respuesta verificada
> {"etag":"\"HHmlwZH9fj0\"","items":[{"etag":"\"zWzsLypQQqA\"","id":"<task_id>","kind":"tasks#taskList","selfLink":"https://www.googleapis.com/tasks/v1/users/@me/lists/MTM1NzY2ODE

## Formulario

```composio
type: form
tool: GOOGLETASKS_LIST_TASK_LISTS
label: "List task lists"
description: "Fetches the authenticated user's task lists from Google Tasks; results may be paginated."
submit: Ejecutar
result: notice
fields:
  - key: pageToken
    label: "Page Token"
    type: text
  - key: maxResults
    label: "Max Results"
    type: number
    default: 20
```

## Ejemplo

```composio
type: button
tool: GOOGLETASKS_LIST_TASK_LISTS
label: "Ejecutar"
args:
  maxResults: 50
```
