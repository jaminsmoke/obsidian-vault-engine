---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_PATCH_LABEL"
toolkit: "gmail"
nombre: "Patch Label"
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
  - "Patch Label"
---

# Patch Label

Tool `GMAIL_PATCH_LABEL` · escritura · Etiquetas.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_PATCH_LABEL
label: "Patch Label"
description: "Patches the specified user-created label."
submit: Ejecutar
result: notice
fields:
  - key: userId
    label: "Usuario"
    default: "me"
    required: true
  - key: id
    label: "ID"
    required: true
```
