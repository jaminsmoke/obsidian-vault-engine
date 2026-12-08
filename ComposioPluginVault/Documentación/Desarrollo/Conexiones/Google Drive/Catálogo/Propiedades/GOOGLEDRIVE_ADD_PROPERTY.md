---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_ADD_PROPERTY"
toolkit: "googledrive"
nombre: "Insert property (v2 api)"
familia: "Propiedades"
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
  - "Insert property (v2 api)"
---

# Insert property (v2 api)

Tool `GOOGLEDRIVE_ADD_PROPERTY` · escritura · Propiedades.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com/file/d/<file_id>/view","etag":"\"YKw69UVQgUqCKOpTVHF5a1d3z30\"","key":"prueba","kind":"drive#property","link_label":"View File in Googl

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_ADD_PROPERTY
label: "Insert property (v2 api)"
description: "Tool to add a property to a file, or update it if it already exists (v2 API)."
submit: Ejecutar
result: notice
fields:
  - key: fileId
    label: "File Id"
    type: text
    required: true
  - key: property_key
    label: "Property Key"
    type: text
    required: true
  - key: property_value
    label: "Property Value"
    type: text
    required: true
  - key: alt
    label: "AltFormat"
    type: select
    options:
      - json
      - media
      - proto
  - key: key
    label: "Key"
    type: text
  - key: xgafv
    label: "XgafvFormat"
    type: select
    options:
      - 1
      - 2
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_ADD_PROPERTY
label: "Ejecutar"
args:
  fileId: "<file_id>"
  property_key: "prueba"
  property_value: "uno"
```
