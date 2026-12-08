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
estado: "completado"
verificado: true
aliases:
  - "Search People"
---

# Search People

Tool `GMAIL_SEARCH_PEOPLE` · lectura · Contactos.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Busca en contactos; una consulta de una letra puede no devolver nada.

> [!note] Respuesta verificada
> Con `query: "a"` devuelve `{ "results": [] }`.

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
