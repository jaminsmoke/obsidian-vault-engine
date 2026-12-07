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
estado: "completado"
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
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"display_url":"https://docs.google.com/spreadsheets/d/1OHepQC2puKzeQ6u0UuFqv7496XM8va-nx-ahEGLeTkU/edit?usp=drivesdk","mime_type":"application/vnd.go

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

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_MOVE_SPREADSHEET_TO_FOLDER
label: "Ejecutar"
args:
  spreadsheet_id: "<spreadsheet_id>"
  destination_folder_id: "188Tque7xpuFCA1w4XRgW_MPyPymGjlUj"
```
