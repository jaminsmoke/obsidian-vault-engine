---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_UPDATE_LABEL"
toolkit: "gmail"
nombre: "Update Label"
familia: "Etiquetas"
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
  - "Update Label"
---

# Update Label

Tool `GMAIL_UPDATE_LABEL` · escritura · Etiquetas.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_UPDATE_LABEL
label: "Update Label"
description: "Updates an existing Gmail label's name, visibility settings, or color to help organize the mailbox."
submit: Ejecutar
result: notice
fields:
  - key: id
    label: "ID"
    required: true
```
