---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_GET_PRESENTATION_PAGE_THUMBNAIL"
toolkit: "googledrive"
nombre: "Get presentation page thumbnail"
familia: "Otros"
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
  - "Get presentation page thumbnail"
---

# Get presentation page thumbnail

Tool `GOOGLEDRIVE_GET_PRESENTATION_PAGE_THUMBNAIL` · lectura · Otros.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"content_url":"https://lh7-us.googleusercontent.com/docsdf/AFQj2d7_5ibEZIeeQZ2kTdcf7i0JE6xX0nrjuq-vwskPlwHzkXzAwKoEYsElxhd-7HD8_vnpBXwBeZSDFm-<file_id>

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_GET_PRESENTATION_PAGE_THUMBNAIL
label: "Get presentation page thumbnail"
description: "Generate one short-lived page thumbnail URL using an expensive Slides quota read."
submit: Ejecutar
result: notice
fields:
  - key: page_object_id
    label: "Page Object Id"
    type: text
    required: true
  - key: presentation_id
    label: "Presentation Id"
    type: text
    required: true
  - key: mime_type
    label: "Mime Type"
    type: text
    default: "PNG"
  - key: thumbnail_size
    label: "Thumbnail Size"
    type: select
    options:
      - LARGE
      - MEDIUM
      - SMALL
    default: "LARGE"
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_GET_PRESENTATION_PAGE_THUMBNAIL
label: "Ejecutar"
args:
  presentation_id: "<file_id>"
  page_object_id: "p"
```
