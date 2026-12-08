---
tags:
  - composio
  - notion-tool
slug: "NOTION_UPSERT_ROW_DATABASE"
toolkit: "notion"
nombre: "Upsert database rows"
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
verificado: true
aliases:
  - "Upsert database rows"
---

# Upsert database rows

Tool `NOTION_UPSERT_ROW_DATABASE` · escritura · Bases de datos.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026. Argumentos que el formulario no cubre por ser estructurados: `items`.

> [!note] Respuesta verificada
> "error_count":0,"results":[{"action":"updated","error_code":null,"error_message":null,"index":0,"ok":true,"page_id":"RECURSO_EJEMPLO_46

## Formulario

```composio
type: form
tool: NOTION_UPSERT_ROW_DATABASE
label: "Upsert database rows"
description: "Upserts Notion database rows in bulk by querying a filter for each item, then creating a row if none is returned or updating a match. Only the first query page is examined; multiple matches can update the first or pro..."
submit: Ejecutar
result: notice
fields:
  - key: database_id
    label: "Database Id"
    placeholder: "a12b3c4d-5e6f-7890-abcd-ef1234567890"
  - key: data_source_id
    label: "Data Source Id"
    placeholder: "f47ac10b-58cc-4372-a567-0e02b2c3d479"
```
