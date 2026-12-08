---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_CLEAR_SPREADSHEET_VALUES"
toolkit: "googledrive"
nombre: "Clear spreadsheet values"
familia: "Hojas de cálculo"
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
  - "Clear spreadsheet values"
---

# Clear spreadsheet values

Tool `GOOGLEDRIVE_CLEAR_SPREADSHEET_VALUES` · escritura · Hojas de cálculo.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"clearedRange":"'prueba-hoja'!A2:B2","spreadsheetId":"<file_id>"}

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_CLEAR_SPREADSHEET_VALUES
label: "Clear spreadsheet values"
description: "Permanently clear values from one range while preserving formatting, notes, and validation."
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
tool: GOOGLEDRIVE_CLEAR_SPREADSHEET_VALUES
label: "Ejecutar"
args:
  spreadsheet_id: "<file_id>"
  range: "A2:B2"
```
