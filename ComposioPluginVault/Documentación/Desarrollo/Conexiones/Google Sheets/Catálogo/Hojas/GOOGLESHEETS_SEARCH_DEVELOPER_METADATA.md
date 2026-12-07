---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_SEARCH_DEVELOPER_METADATA"
toolkit: "googlesheets"
nombre: "Search developer metadata"
familia: "Hojas"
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
estado: "completado"
aliases:
  - "Search developer metadata"
---

# Search developer metadata

Tool `GOOGLESHEETS_SEARCH_DEVELOPER_METADATA` · lectura · Hojas.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"display_url":"https://docs.google.com/spreadsheets/d/1OHepQC2puKzeQ6u0UuFqv7496XM8va-nx-ahEGLeTkU/edit"}

## Formulario

```composio
type: form
tool: GOOGLESHEETS_SEARCH_DEVELOPER_METADATA
label: "Search developer metadata"
description: "Tool to search for developer metadata in a spreadsheet."
submit: Ejecutar
result: notice
fields:
  - key: spreadsheetId
    label: "Spreadsheet Id"
    type: text
    required: true
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_SEARCH_DEVELOPER_METADATA
label: "Ejecutar"
args:
  spreadsheetId: "<spreadsheet_id>"
  dataFilters: [{"developerMetadataLookup":{"metadataKey":"composio"}}]
```
