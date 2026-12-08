---
tags:
  - composio
  - google-tasks-tool
slug: "GOOGLETASKS_DELETE_TASK_LIST"
toolkit: "googletasks"
nombre: "Delete task list"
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
  - "Delete task list"
---

# Delete task list

Tool `<task_id>` · escritura · Listas.

Parte de [[Google Tasks]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada con listas y tareas de prueba el 7 de diciembre de 2026, borradas al terminar.

> [!note] Respuesta verificada
> {}

## Formulario

```composio
type: form
tool: GOOGLETASKS_DELETE_TASK_LIST
label: "Delete task list"
description: "Permanently deletes an existing Google Task list, identified by `tasklist_id`, along with all its tasks; this operation is irreversible."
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
tool: GOOGLETASKS_DELETE_TASK_LIST
label: "Ejecutar"
args:
  tasklist_id: "<task_list_id>"
```
