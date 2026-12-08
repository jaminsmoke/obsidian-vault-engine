---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_GET_FILE_PROPERTY"
toolkit: "googledrive"
nombre: "Get property (v2)"
familia: "Propiedades"
tipo: "lectura"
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
  - "Get property (v2)"
---

# Get property (v2)

Tool `GOOGLEDRIVE_GET_FILE_PROPERTY` · lectura · Propiedades.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com/file/d/<file_id>/view","etag":"\"YKw69UVQgUqCKOpTVHF5a1d3z30\"","key":"prueba","kind":"drive#property","link_label":"View File in Googl

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_GET_FILE_PROPERTY
label: "Get property (v2)"
description: "Tool to get a property by its key using Google Drive API v2."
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
  - key: visibility
    label: "Visibility"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_GET_FILE_PROPERTY
label: "Ejecutar"
args:
  fileId: "<file_id>"
  propertyKey: "prueba"
```
