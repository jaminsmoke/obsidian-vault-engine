---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_MODIFY_THREAD_LABELS"
toolkit: "gmail"
nombre: "Modify thread labels"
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
  - "Modify thread labels"
---

# Modify thread labels

Tool `GMAIL_MODIFY_THREAD_LABELS` · escritura · Hilos.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_MODIFY_THREAD_LABELS
label: "Modify thread labels"
description: "Adds or removes specified existing label IDs from a Gmail thread, affecting all its messages; ensure the thread ID is valid."
submit: Ejecutar
result: notice
fields:
  - key: thread_id
    label: "ID del hilo"
    required: true
```
