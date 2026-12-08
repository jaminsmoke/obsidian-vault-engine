---
tags:
  - composio
  - google-tasks-tool
slug: "GOOGLETASKS_CLEAR_TASKS"
toolkit: "googletasks"
nombre: "Clear tasks"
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
  - "Clear tasks"
---

# Clear tasks

Tool `<task_id>` · escritura · Tareas.

Parte de [[Google Tasks]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada con listas y tareas de prueba el 7 de diciembre de 2026, borradas al terminar. Solo elimina las tareas completadas de la lista indicada.

> [!note] Respuesta verificada
> {}

## Formulario

```composio
type: form
tool: GOOGLETASKS_CLEAR_TASKS
label: "Clear tasks"
description: "Permanently and irreversibly clears all completed tasks from a specified Google Tasks list; this action is destructive, idempotent, and cannot be undone."
submit: Ejecutar
result: notice
fields:
  - key: tasklist
    label: "Tasklist"
    type: text
    required: true
```

## Ejemplo

```composio
type: button
tool: GOOGLETASKS_CLEAR_TASKS
label: "Ejecutar"
args:
  tasklist: "<task_list_id>"
```
