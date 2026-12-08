---
tags:
  - composio
  - google-slides-tool
slug: "GOOGLESLIDES_PRESENTATIONS_BATCH_UPDATE"
toolkit: "googleslides"
nombre: "Update presentation (batch/markdown)"
familia: "Contenido"
tipo: "escritura"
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
  - "Update presentation (batch/markdown)"
---

# Update presentation (batch/markdown)

Tool `GOOGLESLIDES_PRESENTATIONS_BATCH_UPDATE` · escritura · Contenido.

Parte de [[Google Slides]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada con presentaciones de prueba el 7 de diciembre de 2026, borradas al terminar. Cada petición es un objeto con una clave de la API de Slides, por ejemplo `createSlide`.

> [!note] Respuesta verificada
> {"commentUpdateState":"NO_UPDATES_REQUESTED","presentationId":"<presentation_id>","replies":[{"createSlide":{"objectId":"pruebaSlide"}}],"requestCount":1,"writeControl":{"re

## Formulario

```composio
type: form
tool: GOOGLESLIDES_PRESENTATIONS_BATCH_UPDATE
label: "Update presentation (batch/markdown)"
description: "Update a Google Slides presentation using markdown or raw API requests."
submit: Ejecutar
result: notice
fields:
  - key: presentationId
    label: "Presentation Id"
    type: text
    required: true
  - key: markdown_text
    label: "Markdown Text"
    type: textarea
```

## Ejemplo

```composio
type: button
tool: GOOGLESLIDES_PRESENTATIONS_BATCH_UPDATE
label: "Ejecutar"
args:
  presentationId: "<presentation_id>"
  requests: [{"createSlide":{"objectId":"pruebaSlide","slideLayoutReference":{"predefinedLayout":"TITLE_AND_BODY"}}}]
```
