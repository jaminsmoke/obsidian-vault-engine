---
tags:
  - composio
  - notion-tool
slug: "NOTION_FETCH_DATABASE"
toolkit: "notion"
nombre: "Fetch Database"
familia: "Bases de datos"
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
  - "Fetch Database"
---

# Fetch Database

Tool `NOTION_FETCH_DATABASE` · lectura · Bases de datos.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el workspace: la ficha está creada desde el esquema, falta ejecutarla.

## Formulario

```composio
type: form
tool: NOTION_FETCH_DATABASE
label: "Fetch Database"
description: "Fetches a Notion database's structural metadata (properties, title, etc.) via its `database_id`, not the data entries; `database_id` must reference an existing database."
submit: Ejecutar
result: notice
fields:
  - key: database_id
    label: "Database Id"
    required: true
    placeholder: "2ec43c10-7ecd-8159-a8f4-ff16630df66c"
```
