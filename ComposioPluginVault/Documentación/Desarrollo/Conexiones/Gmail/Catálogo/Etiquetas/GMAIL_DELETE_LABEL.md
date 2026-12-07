---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_DELETE_LABEL"
toolkit: "gmail"
nombre: "Delete label from account (permanent)"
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
  - "Delete label from account (permanent)"
---

# Delete label from account (permanent)

Tool `GMAIL_DELETE_LABEL` · escritura · Etiquetas.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_DELETE_LABEL
label: "Delete label from account (permanent)"
description: "Permanently DELETES a user-created Gmail label from the account (not from a message)."
submit: Ejecutar
result: notice
fields:
  - key: label_id
    label: "ID de la etiqueta"
    required: true
```
