---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_LIST_DRIVE_CHANGES"
toolkit: "googlesheets"
nombre: "List drive changes"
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
  - "List drive changes"
---

# List drive changes

Tool `GOOGLESHEETS_LIST_DRIVE_CHANGES` · lectura · Drive.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"changes":[],"new_start_page_token":"779"}

## Formulario

```composio
type: form
tool: GOOGLESHEETS_LIST_DRIVE_CHANGES
label: "List drive changes"
description: "Start a Drive change monitor or list one page after an existing token."
submit: Ejecutar
result: notice
fields:
  - key: spaces
    label: "Spaces"
    type: text
    default: "drive"
  - key: drive_id
    label: "Drive Id"
    type: text
  - key: page_size
    label: "Page Size"
    type: number
    default: 100
  - key: page_token
    label: "Page Token"
    type: text
  - key: include_labels
    label: "Include Labels"
    type: text
  - key: include_removed
    label: "Include Removed"
    type: toggle
    default: true
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_LIST_DRIVE_CHANGES
label: "Ejecutar"
args:
  page_size: 3
```
