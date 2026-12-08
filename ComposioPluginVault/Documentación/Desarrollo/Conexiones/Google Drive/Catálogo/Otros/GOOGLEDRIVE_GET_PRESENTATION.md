---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_GET_PRESENTATION"
toolkit: "googledrive"
nombre: "Get google slides presentation"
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
  - "Get google slides presentation"
---

# Get google slides presentation

Tool `GOOGLEDRIVE_GET_PRESENTATION` · lectura · Otros.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"commentsViewMode":"COMMENTS_VIEW_MODE_OMITTED","layouts":[{"layoutProperties":{"displayName":"Diapositiva con título","masterObjectId":"simple-light-2","name":"TITLE"},"objectId":"p2","pageElements"

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_GET_PRESENTATION
label: "Get google slides presentation"
description: "Retrieves a Google Slides presentation by ID, including its page structures."
submit: Ejecutar
result: notice
fields:
  - key: presentation_id
    label: "Presentation Id"
    type: text
    required: true
  - key: fields
    label: "Fields"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_GET_PRESENTATION
label: "Ejecutar"
args:
  presentation_id: "<file_id>"
```
