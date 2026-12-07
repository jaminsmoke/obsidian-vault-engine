---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_MUTATE_CONDITIONAL_FORMAT_RULES"
toolkit: "googlesheets"
nombre: "Mutate conditional format rules"
familia: "Formato"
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
  - "Mutate conditional format rules"
---

# Mutate conditional format rules

Tool `GOOGLESHEETS_MUTATE_CONDITIONAL_FORMAT_RULES` · escritura · Formato.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"display_url":"https://docs.google.com/spreadsheets/d/1OHepQC2puKzeQ6u0UuFqv7496XM8va-nx-ahEGLeTkU/edit#gid=0","operation":"ADD","replies":[{}],"shee

## Formulario

```composio
type: form
tool: GOOGLESHEETS_MUTATE_CONDITIONAL_FORMAT_RULES
label: "Mutate conditional format rules"
description: "Add, update, delete, or reorder conditional format rules on a Google Sheet."
submit: Ejecutar
result: notice
fields:
  - key: sheet_id
    label: "Sheet Id"
    type: number
    required: true
  - key: operation
    label: "Operation"
    type: select
    options:
      - ADD
      - UPDATE
      - DELETE
      - MOVE
    required: true
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: index
    label: "Index"
    type: number
  - key: new_index
    label: "New Index"
    type: number
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_MUTATE_CONDITIONAL_FORMAT_RULES
label: "Ejecutar"
args:
  spreadsheet_id: "<spreadsheet_id>"
  operation: "ADD"
  sheet_id: 0
  rule: {"ranges":[{"sheetId":0,"startRowIndex":0,"endRowIndex":3}],"booleanRule":{"condition":{"type":"NUMBER_GREATER","values":[{"userEnteredValue":"26"}]},"format":{"backgroundColor":{"red":0.9,"green":0.9,"blue":0.5}}}}
```
