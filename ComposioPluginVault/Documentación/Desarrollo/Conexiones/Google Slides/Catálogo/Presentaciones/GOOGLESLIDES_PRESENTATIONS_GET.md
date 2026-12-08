---
tags:
  - composio
  - google-slides-tool
slug: "GOOGLESLIDES_PRESENTATIONS_GET"
toolkit: "googleslides"
nombre: "Get presentation"
familia: "Presentaciones"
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
  - "Get presentation"
---

# Get presentation

Tool `GOOGLESLIDES_PRESENTATIONS_GET` · lectura · Presentaciones.

Parte de [[Google Slides]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada con presentaciones de prueba el 7 de diciembre de 2026, borradas al terminar.

> [!note] Respuesta verificada
> {"commentsViewMode":"COMMENTS_VIEW_MODE_OMITTED","layouts":[{"layoutProperties":{"displayName":"Diapositiva con título","masterObjectId":"simple-light-2","name":"TITLE"},"objectId":"p2","pageElements"

## Formulario

```composio
type: form
tool: GOOGLESLIDES_PRESENTATIONS_GET
label: "Get presentation"
description: "Retrieve the latest version of a presentation by ID or exact name, selecting the first matching non-trashed presentation for a name."
submit: Ejecutar
result: notice
fields:
  - key: fields
    label: "Fields"
    type: text
  - key: presentationId
    label: "Presentation Id"
    type: text
  - key: presentationName
    label: "Presentation Name"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLESLIDES_PRESENTATIONS_GET
label: "Ejecutar"
args:
  presentationId: "<presentation_id>"
```
