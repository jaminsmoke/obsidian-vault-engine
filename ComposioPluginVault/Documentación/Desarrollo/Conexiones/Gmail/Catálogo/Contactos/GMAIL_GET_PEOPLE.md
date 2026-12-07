---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_GET_PEOPLE"
toolkit: "gmail"
nombre: "Get People"
familia: "Contactos"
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
  - "Get People"
---

# Get People

Tool `GMAIL_GET_PEOPLE` · lectura · Contactos.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_GET_PEOPLE
label: "Get People"
description: "Retrieves a person's details by resource name or lists the authenticated user's Other Contacts, using a field mask to select the information returned."
submit: Ejecutar
result: notice
fields:
  - key: sources
    label: "Sources"
  - key: page_size
    label: "Page size"
    type: number
    default: "10"
```
