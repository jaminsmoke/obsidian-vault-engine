---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_LIST_SPREADSHEET_CHARTS"
toolkit: "googledocs"
nombre: "Get charts from spreadsheet"
familia: "Hojas de cálculo"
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
  - "Get charts from spreadsheet"
---

# Get charts from spreadsheet

Tool `GOOGLEDOCS_LIST_SPREADSHEET_CHARTS` · lectura · Hojas de cálculo.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el documento conectado: la ficha sale del esquema, falta ejecutarla. Devolución directa de la API; los argumentos estructurados van en el formulario solo si son simples.

## Formulario

```composio
type: form
tool: GOOGLEDOCS_LIST_SPREADSHEET_CHARTS
label: "Get charts from spreadsheet"
description: "Tool to retrieve a list of all charts from a specified Google Sheets spreadsheet."
submit: Ejecutar
result: notice
fields:
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
```
