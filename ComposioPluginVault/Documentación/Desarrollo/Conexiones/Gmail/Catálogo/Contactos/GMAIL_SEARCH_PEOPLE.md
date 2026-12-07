---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_SEARCH_PEOPLE"
toolkit: "gmail"
nombre: "Search People"
familia: "Contactos"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
  - list
  - table
bloque_incompatible:
  - chart
  - timeline
estado: "parcial"
aliases:
  - "Search People"
---

# Search People

Tool `GMAIL_SEARCH_PEOPLE` · lectura · Contactos.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_SEARCH_PEOPLE
label: "Search People"
description: "Searches saved contacts and optionally Other Contacts by query, returning matching person records."
submit: Ejecutar
result: notice
fields:
  - key: query
    label: "Consulta"
    required: true
```
