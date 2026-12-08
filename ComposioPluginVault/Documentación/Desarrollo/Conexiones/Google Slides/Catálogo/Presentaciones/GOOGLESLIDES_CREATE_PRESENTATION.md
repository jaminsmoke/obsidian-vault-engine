---
tags:
  - composio
  - google-slides-tool
slug: "GOOGLESLIDES_CREATE_PRESENTATION"
toolkit: "googleslides"
nombre: "Create google slides presentation"
familia: "Presentaciones"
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
  - "Create google slides presentation"
---

# Create google slides presentation

Tool `GOOGLESLIDES_CREATE_PRESENTATION` · escritura · Presentaciones.

Parte de [[Google Slides]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada con presentaciones de prueba el 7 de diciembre de 2026, borradas al terminar. La respuesta trae la presentación completa; el id está en `presentationId`.

> [!note] Respuesta verificada
> {"layouts":[{"layoutProperties":{"displayName":"Diapositiva con título","masterObjectId":"simple-light-2","name":"TITLE"},"objectId":"p2","pageElements":[{"objectId":"p2_i0","shape":{"placeholder":{"p

## Formulario

```composio
type: form
tool: GOOGLESLIDES_CREATE_PRESENTATION
label: "Create google slides presentation"
description: "Create a blank Google Slides presentation with an optional title and presentation ID."
submit: Ejecutar
result: notice
fields:
  - key: title
    label: "Title"
    type: text
  - key: locale
    label: "Locale"
    type: text
  - key: presentationId
    label: "Presentation Id"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLESLIDES_CREATE_PRESENTATION
label: "Ejecutar"
args:
  title: "Prueba Composio — Slides"
```
