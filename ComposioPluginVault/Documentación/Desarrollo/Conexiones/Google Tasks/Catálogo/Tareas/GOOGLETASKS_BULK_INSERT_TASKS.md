---
tags:
  - composio
  - google-tasks-tool
slug: "GOOGLETASKS_BULK_INSERT_TASKS"
toolkit: "googletasks"
nombre: "Bulk insert tasks (deprecated)"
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
  - "Bulk insert tasks (deprecated)"
---

# Bulk insert tasks (deprecated)

Tool `<task_id>` · escritura · Tareas.

Parte de [[Google Tasks]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada con listas y tareas de prueba el 7 de diciembre de 2026, borradas al terminar. Devuelve `results` con cada tarea creada en `results[].task`.

> [!note] Respuesta verificada
> {"created_count":2,"failed_count":0,"results":[{"error":null,"index":1,"success":true,"task":{"etag":"\"-Gk_BOQNMjM\"","id":"<task_id>","kind":"tasks#task","links":[],"position":"00000000

## Formulario

```composio
type: form
tool: GOOGLETASKS_BULK_INSERT_TASKS
label: "Bulk insert tasks (deprecated)"
description: "DEPRECATED: Use BatchExecute instead."
submit: Ejecutar
result: notice
fields:
  - key: tasklist_id
    label: "Tasklist Id"
    type: text
    required: true
  - key: batch_size
    label: "Batch Size"
    type: number
    default: 50
```

## Ejemplo

```composio
type: button
tool: GOOGLETASKS_BULK_INSERT_TASKS
label: "Ejecutar"
args:
  tasklist_id: "<task_list_id>"
  tasks: [{"title":"Tarea en bloque 1"},{"title":"Tarea en bloque 2","notes":"Con nota"}]
```
