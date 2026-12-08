---
tags:
  - composio
  - google-slides-tool
slug: "GOOGLESLIDES_PRESENTATIONS_PAGES_GET"
toolkit: "googleslides"
nombre: "Get presentation page"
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
  - "Get presentation page"
---

# Get presentation page

Tool `GOOGLESLIDES_PRESENTATIONS_PAGES_GET` · lectura · Diapositivas.

Parte de [[Google Slides]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada con presentaciones de prueba el 7 de diciembre de 2026, borradas al terminar.

> [!note] Respuesta verificada
> {"commentsViewMode":"COMMENTS_VIEW_MODE_OMITTED","objectId":"p","pageElements":[{"objectId":"i0","shape":{"placeholder":{"parentObjectId":"p2_i0","type":"CENTERED_TITLE"},"shapeProperties":{"autofit":

## Formulario

```composio
type: form
tool: GOOGLESLIDES_PRESENTATIONS_PAGES_GET
label: "Get presentation page"
description: "Tool to get the latest version of a specific page in a presentation."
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
```

## Ejemplo

```composio
type: button
tool: GOOGLESLIDES_PRESENTATIONS_PAGES_GET
label: "Ejecutar"
args:
  presentationId: "<presentation_id>"
  pageObjectId: "p"
```
