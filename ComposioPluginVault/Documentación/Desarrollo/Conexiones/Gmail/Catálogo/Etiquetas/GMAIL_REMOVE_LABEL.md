---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_REMOVE_LABEL"
toolkit: "gmail"
nombre: "Remove label (Deprecated)"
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
  - "Remove label (Deprecated)"
---

# Remove label (Deprecated)

Tool `GMAIL_REMOVE_LABEL` · escritura · Etiquetas.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_REMOVE_LABEL
label: "Remove label (Deprecated)"
description: "Permanently deletes an existing user-created Gmail label by ID and removes it from messages and threads where it is applied."
submit: Ejecutar
result: notice
fields:
  - key: label_id
    label: "ID de la etiqueta"
    required: true
```
