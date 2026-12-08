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
estado: "completado"
verificado: true
aliases:
  - "Modify thread labels"
---

# Modify thread labels

Tool `GMAIL_MODIFY_THREAD_LABELS` · escritura · Hilos.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Aplica a todos los mensajes del hilo.

> [!note] Respuesta verificada
> Devuelve el hilo completo con `historyId` y los mensajes etiquetados.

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
