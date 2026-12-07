---
tags:
  - composio
  - notion-tool
slug: "NOTION_INSERT_ROW_FROM_NL"
toolkit: "notion"
nombre: "Insert Row From Natural Language"
familia: "Bases de datos"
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
estado: "completado"
aliases:
  - "Insert Row From Natural Language"
---

# Insert Row From Natural Language

Tool `NOTION_INSERT_ROW_FROM_NL` · escritura · Bases de datos.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "created_time":"2026-12-07T18:14:00.000Z","id":"42f41ebe-623c-8192-9a0d-caf00cd1bc2d","llm_generated_fields":{"Estado":{"select":{"name":"Alta"}},"Nom

## Formulario

```composio
type: form
tool: NOTION_INSERT_ROW_FROM_NL
label: "Insert Row From Natural Language"
description: "Creates a new row (page) in a Notion database from a natural language description. Fetches the database schema at runtime, uses an LLM to generate the correctly-formatted property payload, and creates the page."
submit: Ejecutar
result: notice
fields:
  - key: nl_query
    label: "Nl Query"
    required: true
  - key: database_id
    label: "Database Id"
    required: true
    placeholder: "59833787-2cf9-4fdf-8782-e53db20768a5"
  - key: icon
    label: "Icon"
    placeholder: "📝"
  - key: cover
    label: "Cover"
```
