---
tags:
  - composio
  - google-tasks-tool
slug: "GOOGLETASKS_BATCH_EXECUTE"
toolkit: "googletasks"
nombre: "Batch execute google tasks operations"
familia: "Utilidades"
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
  - "Batch execute google tasks operations"
---

# Batch execute google tasks operations

Tool `<task_id>` · escritura · Utilidades.

Parte de [[Google Tasks]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada con listas y tareas de prueba el 7 de diciembre de 2026, borradas al terminar. Cada petición lleva `id`, `method` y un `path` que empieza por `/tasks/v1/`.

> [!note] Respuesta verificada
> {"failed_count":0,"results":[{"error":null,"headers":{"Content-Type":"application/json; charset=UTF-8","ETag":"\"IbOsvWrAi4U\"","Vary":"Referer"},"id":"listar","json_body":{"etag":"\"IbOsvWrAi4U\"","i

## Formulario

```composio
type: form
tool: GOOGLETASKS_BATCH_EXECUTE
label: "Batch execute google tasks operations"
description: "Executes multiple Google Tasks API operations in a single HTTP batch request and returns structured per-item results."
submit: Ejecutar
result: notice
fields:
  - key: max_requests
    label: "Max Requests"
    type: number
    default: 1000
```

## Ejemplo

```composio
type: button
tool: GOOGLETASKS_BATCH_EXECUTE
label: "Ejecutar"
args:
  requests: [{"id":"listar","method":"GET","path":"/tasks/v1/lists/<task_id>/tasks"}]
```
