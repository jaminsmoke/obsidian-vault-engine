---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_GET_DOCUMENT"
toolkit: "googledrive"
nombre: "Get document"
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
estado: "parcial"
aliases:
  - "Get document"
---

# Get document

Tool `GOOGLEDRIVE_GET_DOCUMENT` · lectura · Otros.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_GET_DOCUMENT
label: "Get document"
description: "Retrieve a native Google Docs document's structured content and metadata by ID."
submit: Ejecutar
result: notice
fields:
  - key: document_id
    label: "Document Id"
    type: text
    required: true
  - key: include_tabs_content
    label: "Include Tabs Content"
    type: toggle
    default: false
  - key: suggestions_view_mode
    label: "SuggestionsViewMode"
    type: select
    options:
      - DEFAULT_FOR_CURRENT_ACCESS
      - SUGGESTIONS_INLINE
      - PREVIEW_SUGGESTIONS_ACCEPTED
      - PREVIEW_WITHOUT_SUGGESTIONS
```
