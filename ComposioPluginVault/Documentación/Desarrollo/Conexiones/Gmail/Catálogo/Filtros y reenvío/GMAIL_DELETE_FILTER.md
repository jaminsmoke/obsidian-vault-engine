---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_DELETE_FILTER"
toolkit: "gmail"
nombre: "Delete Gmail filter"
familia: "Filtros y reenvío"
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
  - "Delete Gmail filter"
---

# Delete Gmail filter

Tool `GMAIL_DELETE_FILTER` · escritura · Filtros y reenvío.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura, pero la conexión no tiene el permiso necesario
- **Limitaciones**: La cuenta no tiene filtros y crearlos exige `gmail.settings.basic`; no hay nada que borrar.

> [!warning] Bloqueo de permisos
> La cuenta no tiene filtros y crearlos exige `gmail.settings.basic`; no hay nada que borrar.

## Formulario

```composio
type: form
tool: GMAIL_DELETE_FILTER
label: "Delete Gmail filter"
description: "Tool to permanently delete a Gmail filter by its ID."
submit: Ejecutar
result: notice
fields:
  - key: filter_id
    label: "ID del filtro"
    required: true
```
