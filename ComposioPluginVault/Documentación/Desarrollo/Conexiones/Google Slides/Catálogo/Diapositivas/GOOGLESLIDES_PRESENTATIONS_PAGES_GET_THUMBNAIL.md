---
tags:
  - composio
  - google-slides-tool
slug: "GOOGLESLIDES_PRESENTATIONS_PAGES_GET_THUMBNAIL"
toolkit: "googleslides"
nombre: "Get page thumbnail (deprecated)"
familia: "Diapositivas"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
  - table
bloque_incompatible:
  - chart
  - timeline
estado: "completado"
verificado: true
aliases:
  - "Get page thumbnail (deprecated)"
---

# Get page thumbnail (deprecated)

Tool `GOOGLESLIDES_PRESENTATIONS_PAGES_GET_THUMBNAIL` · lectura · Diapositivas.

Parte de [[Google Slides]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada con presentaciones de prueba el 7 de diciembre de 2026, borradas al terminar. Devuelve `contentUrl` firmada con la miniatura PNG.

> [!note] Respuesta verificada
> {"contentUrl":"<thumbnail_url>

## Formulario

```composio
type: form
tool: GOOGLESLIDES_PRESENTATIONS_PAGES_GET_THUMBNAIL
label: "Get page thumbnail (deprecated)"
description: "DEPRECATED: Use GOOGLESLIDES_GET_PAGE_THUMBNAIL2 instead."
submit: Ejecutar
result: notice
fields:
  - key: pageObjectId
    label: "Page Object Id"
    type: text
    required: true
  - key: presentationId
    label: "Presentation Id"
    type: text
    required: true
  - key: thumbnailProperties.mimeType
    label: "Thumbnail Properties.Mime Type"
    type: text
  - key: thumbnailProperties.thumbnailSize
    label: "Thumbnail Properties.Thumbnail Size"
    type: select
    options:
      - THUMBNAIL_SIZE_UNSPECIFIED
      - LARGE
      - MEDIUM
      - SMALL
```

## Ejemplo

```composio
type: button
tool: GOOGLESLIDES_PRESENTATIONS_PAGES_GET_THUMBNAIL
label: "Ejecutar"
args:
  presentationId: "<presentation_id>"
  pageObjectId: "p"
```
