---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_CREATE_LABEL"
toolkit: "gmail"
nombre: "Create label"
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
  - "Create label"
---

# Create label

Tool `GMAIL_CREATE_LABEL` · escritura · Etiquetas.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_CREATE_LABEL
label: "Create label"
description: "Creates a Gmail label and returns its label ID."
submit: Ejecutar
result: notice
fields:
  - key: label_name
    label: "Nombre de la etiqueta"
    required: true
```
