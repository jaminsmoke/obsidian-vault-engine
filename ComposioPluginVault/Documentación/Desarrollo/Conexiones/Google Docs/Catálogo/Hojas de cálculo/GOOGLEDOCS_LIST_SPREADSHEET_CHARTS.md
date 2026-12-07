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
estado: "completado"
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
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. Devuelve `charts: []` si la hoja no tiene gráficos; no es un error. Devolución directa de la API; los argumentos estructurados van en el formulario solo si son simples.

> [!note] Respuesta verificada
> "display_url":"https://docs.google.com/spreadsheets/d/1WmpLMJHm13sIG0v_ORdECWn4n0FfuJyGrLtDbtoJgB4/edit","sheets":[{"properties":{"sheetId":0,"title":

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

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_LIST_SPREADSHEET_CHARTS
label: "Ejecutar"
args:
  spreadsheet_id: "<spreadsheet_id>"
```
