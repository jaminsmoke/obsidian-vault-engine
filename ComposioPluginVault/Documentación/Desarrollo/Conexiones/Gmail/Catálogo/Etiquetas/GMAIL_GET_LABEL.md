---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_GET_LABEL"
toolkit: "gmail"
nombre: "Get label details"
familia: "Etiquetas"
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
  - "Get label details"
---

# Get label details

Tool `GMAIL_GET_LABEL` · lectura · Etiquetas.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_GET_LABEL
label: "Get label details"
description: "Gets details for a specified Gmail label."
submit: Ejecutar
result: notice
fields:
  - key: id
    label: "ID"
    required: true
```
