---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_MOVE_SPREADSHEET_TO_FOLDER"
toolkit: "googlesheets"
nombre: "Move spreadsheet to folder"
familia: "Hojas"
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
  - "Move spreadsheet to folder"
---

# Move spreadsheet to folder

Tool `GOOGLESHEETS_MOVE_SPREADSHEET_TO_FOLDER` · escritura · Hojas.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra la hoja conectada: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLESHEETS_MOVE_SPREADSHEET_TO_FOLDER
label: "Move spreadsheet to folder"
description: "Move an existing Google Spreadsheet to a different Google Drive folder."
submit: Ejecutar
result: notice
fields:
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: destination_folder_id
    label: "Destination Folder Id"
    type: text
    required: true
```
