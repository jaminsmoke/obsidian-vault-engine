---
tags:
  - composio
  - google-tasks-tool
slug: "GOOGLETASKS_DELETE_TASK"
toolkit: "googletasks"
nombre: "Delete task"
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
  - "Delete task"
---

# Delete task

Tool `<task_id>` · escritura · Tareas.

Parte de [[Google Tasks]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada con listas y tareas de prueba el 7 de diciembre de 2026, borradas al terminar.

> [!note] Respuesta verificada
> {}

## Formulario

```composio
type: form
tool: GOOGLETASKS_DELETE_TASK
label: "Delete task"
description: "Deletes a specified task from a Google Tasks list."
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
tool: GOOGLETASKS_DELETE_TASK
label: "Ejecutar"
args:
  tasklist_id: "<task_list_id>"
  task_id: "<task_id>"
```
