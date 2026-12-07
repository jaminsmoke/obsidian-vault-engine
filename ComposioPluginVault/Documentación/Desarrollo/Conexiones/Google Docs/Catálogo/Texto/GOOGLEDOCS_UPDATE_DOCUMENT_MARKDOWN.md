---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_UPDATE_DOCUMENT_MARKDOWN"
toolkit: "googledocs"
nombre: "Update document markdown"
familia: "Texto"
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
estado: "parcial"
aliases:
  - "Update document markdown"
---

# Update document markdown

Tool `GOOGLEDOCS_UPDATE_DOCUMENT_MARKDOWN` · escritura · Texto.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el documento conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLEDOCS_UPDATE_DOCUMENT_MARKDOWN
label: "Update document markdown"
description: "Replaces the body content of a Google Docs tab with rendered Markdown; requires edit permissions."
submit: Ejecutar
result: notice
fields:
  - key: id
    label: "Id"
    type: text
    required: true
  - key: markdown
    label: "Markdown"
    type: textarea
    required: true
  - key: tab_id
    label: "Tab Id"
    type: text
```
