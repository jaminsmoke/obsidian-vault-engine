---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_SEARCH_SPREADSHEETS"
toolkit: "googlesheets"
nombre: "Search spreadsheets"
familia: "Drive"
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
  - "Search spreadsheets"
---

# Search spreadsheets

Tool `GOOGLESHEETS_SEARCH_SPREADSHEETS` · lectura · Drive.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"display_url":null,"next_page_token":null,"search_message":null,"spreadsheets":[{"createdTime":"2026-12-07T18:37:34.837Z","display_url":"https://docs

## Formulario

```composio
type: form
tool: GOOGLESHEETS_SEARCH_SPREADSHEETS
label: "Search spreadsheets"
description: "Search for Google spreadsheets accessible in Drive by name, content, dates, and other filters, including starred and shared-with-me status."
submit: Ejecutar
result: notice
fields:
  - key: query
    label: "Query"
    type: text
  - key: order_by
    label: "Order By"
    type: text
    default: "modifiedTime desc"
  - key: page_token
    label: "Page Token"
    type: text
  - key: max_results
    label: "Max Results"
    type: number
    default: 10
  - key: search_type
    label: "Search Type"
    type: select
    options:
      - name
      - content
      - both
    default: "name"
  - key: starred_only
    label: "Starred Only"
    type: toggle
    default: false
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_SEARCH_SPREADSHEETS
label: "Ejecutar"
args:
  query: "Prueba Composio"
  max_results: 5
```
