---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_UPDATE_FILE_PROPERTY"
toolkit: "googledrive"
nombre: "Update property (v2 api)"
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
  - "Update property (v2 api)"
---

# Update property (v2 api)

Tool `GOOGLEDRIVE_UPDATE_FILE_PROPERTY` · escritura · Propiedades.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com/file/d/<file_id>/view","etag":"\"lUbW9wGb5yFxI58cORGQHiZgZtg\"","key":"prueba","kind":"drive#property","link_label":"View File in Googl

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_UPDATE_FILE_PROPERTY
label: "Update property (v2 api)"
description: "Tool to update a property on a file using Google Drive API v2."
submit: Ejecutar
result: notice
fields:
  - key: fileId
    label: "File Id"
    type: text
    required: true
  - key: propertyKey
    label: "Property Key"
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
  - key: fields
    label: "Fields"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_UPDATE_FILE_PROPERTY
label: "Ejecutar"
args:
  fileId: "<file_id>"
  propertyKey: "prueba"
  property_value: "dos"
```
