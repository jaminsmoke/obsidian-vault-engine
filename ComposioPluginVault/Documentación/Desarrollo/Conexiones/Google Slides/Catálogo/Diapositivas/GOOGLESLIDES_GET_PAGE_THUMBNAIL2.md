---
tags:
  - composio
  - google-slides-tool
slug: "GOOGLESLIDES_GET_PAGE_THUMBNAIL2"
toolkit: "googleslides"
nombre: "Get page thumbnail v2"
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
  - "Get page thumbnail v2"
---

# Get page thumbnail v2

Tool `GOOGLESLIDES_GET_PAGE_THUMBNAIL2` · lectura · Diapositivas.

Parte de [[Google Slides]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada con presentaciones de prueba el 7 de diciembre de 2026, borradas al terminar. Igual que `PRESENTATIONS_PAGES_GET_THUMBNAIL`, con nombres de argumento en camelCase.

> [!note] Respuesta verificada
> {"contentUrl":"<thumbnail_url>

## Formulario

```composio
type: form
tool: GOOGLESLIDES_GET_PAGE_THUMBNAIL2
label: "Get page thumbnail v2"
description: "Tool to generate a thumbnail of the latest version of a specified page."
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
tool: GOOGLESLIDES_GET_PAGE_THUMBNAIL2
label: "Ejecutar"
args:
  presentationId: "<presentation_id>"
  pageObjectId: "p"
```
