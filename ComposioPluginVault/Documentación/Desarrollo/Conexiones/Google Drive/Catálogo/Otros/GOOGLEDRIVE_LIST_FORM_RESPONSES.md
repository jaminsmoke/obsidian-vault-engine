---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_LIST_FORM_RESPONSES"
toolkit: "googledrive"
nombre: "List google form responses"
familia: "Otros"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
  - list
  - table
bloque_incompatible:
  - chart
  - timeline
estado: "parcial"
aliases:
  - "List google form responses"
---

# List google form responses

Tool `GOOGLEDRIVE_LIST_FORM_RESPONSES` · lectura · Otros.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar: Sin formulario de prueba no hay respuestas que listar.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_LIST_FORM_RESPONSES
label: "List google form responses"
description: "Return one page of submissions for a Google Form."
submit: Ejecutar
result: notice
fields:
  - key: form_id
    label: "Form Id"
    type: text
    required: true
  - key: filter
    label: "Filter"
    type: text
  - key: page_size
    label: "Page Size"
    type: number
  - key: page_token
    label: "Page Token"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_LIST_FORM_RESPONSES
label: "Ejecutar"
args:
  form_id: "<form_id>"
```
