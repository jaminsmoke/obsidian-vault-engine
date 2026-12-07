---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_GET_FILTER"
toolkit: "gmail"
nombre: "Get Gmail filter"
familia: "Filtros y reenvío"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
bloque_incompatible:
  - chart
  - timeline
estado: "parcial"
aliases:
  - "Get Gmail filter"
---

# Get Gmail filter

Tool `GMAIL_GET_FILTER` · lectura · Filtros y reenvío.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: La cuenta no tiene filtros, así que no hay respuesta válida que verificar; hace falta crear uno para probarla.

> [!note] Respuesta verificada
> Con cualquier id devuelve 404 `notFound`: la cuenta no tiene filtros que consultar.

## Formulario

```composio
type: form
tool: GMAIL_GET_FILTER
label: "Get Gmail filter"
description: "Tool to retrieve a specific Gmail filter by its ID."
submit: Ejecutar
result: notice
fields:
  - key: id
    label: "ID"
    required: true
```
