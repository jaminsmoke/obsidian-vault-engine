---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_DELETE_THREAD"
toolkit: "gmail"
nombre: "Delete thread"
familia: "Hilos"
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
estado: "parcial"
aliases:
  - "Delete thread"
---

# Delete thread

Tool `GMAIL_DELETE_THREAD` · escritura · Hilos.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_DELETE_THREAD
label: "Delete thread"
description: "Tool to immediately and permanently delete a specified thread and all its messages."
submit: Ejecutar
result: notice
fields:
  - key: id
    label: "ID"
    required: true
```
