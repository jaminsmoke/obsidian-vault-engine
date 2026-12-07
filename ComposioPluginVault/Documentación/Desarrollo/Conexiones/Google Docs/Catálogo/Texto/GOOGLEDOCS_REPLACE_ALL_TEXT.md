---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_REPLACE_ALL_TEXT"
toolkit: "googledocs"
nombre: "Replace all text in document"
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
  - "Replace all text in document"
---

# Replace all text in document

Tool `GOOGLEDOCS_REPLACE_ALL_TEXT` · escritura · Texto.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el documento conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLEDOCS_REPLACE_ALL_TEXT
label: "Replace all text in document"
description: "Replaces occurrences of text in a Google Document, either across the document or in selected tabs."
submit: Ejecutar
result: notice
fields:
  - key: find_text
    label: "Find Text"
    type: textarea
    required: true
  - key: document_id
    label: "Document Id"
    type: text
    required: true
  - key: replace_text
    label: "Replace Text"
    type: textarea
    required: true
  - key: match_case
    label: "Match Case"
    type: toggle
    default: "false"
  - key: search_by_regex
    label: "Search By Regex"
    type: toggle
    default: "false"
```
