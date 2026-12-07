---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_CLEAR_VALUES"
toolkit: "googlesheets"
nombre: "Clear spreadsheet values"
familia: "Valores"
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
  - "Clear spreadsheet values"
---

# Clear spreadsheet values

Tool `GOOGLESHEETS_CLEAR_VALUES` · escritura · Valores.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"clearedRange":"'Hoja 1'!E1:E2","display_url":"https://docs.google.com/spreadsheets/d/1OHepQC2puKzeQ6u0UuFqv7496XM8va-nx-ahEGLeTkU/edit","spreadsheet

## Formulario

```composio
type: form
tool: GOOGLESHEETS_CLEAR_VALUES
label: "Clear spreadsheet values"
description: "Clears cell content (preserving formatting and notes) from a specified A1 notation range in a Google Spreadsheet; the range must correspond to an existing sheet and cells."
submit: Ejecutar
result: notice
fields:
  - key: range
    label: "Range"
    type: text
    required: true
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_CLEAR_VALUES
label: "Ejecutar"
args:
  spreadsheet_id: "<spreadsheet_id>"
  range: "<hoja>!E1:E2"
```
