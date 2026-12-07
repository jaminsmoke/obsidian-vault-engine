---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_CREATE_GOOGLE_SHEET1"
toolkit: "googlesheets"
nombre: "Create a google sheet"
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
  - "Create a google sheet"
---

# Create a google sheet

Tool `GOOGLESHEETS_CREATE_GOOGLE_SHEET1` · escritura · Hojas.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra la hoja conectada: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLESHEETS_CREATE_GOOGLE_SHEET1
label: "Create a google sheet"
description: "Creates a new Google Spreadsheet in Drive with an optional title and folder ID or exact folder name."
submit: Ejecutar
result: notice
fields:
  - key: title
    label: "Title"
    type: text
  - key: folder_id
    label: "Folder Id"
    type: text
  - key: folder_name
    label: "Folder Name"
    type: text
```
