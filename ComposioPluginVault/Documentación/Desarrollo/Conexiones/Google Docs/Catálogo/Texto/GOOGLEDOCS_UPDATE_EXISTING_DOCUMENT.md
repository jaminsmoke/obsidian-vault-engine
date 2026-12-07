---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_UPDATE_EXISTING_DOCUMENT"
toolkit: "googledocs"
nombre: "Update existing document"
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
  - "Update existing document"
---

# Update existing document

Tool `GOOGLEDOCS_UPDATE_EXISTING_DOCUMENT` · escritura · Texto.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el documento conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLEDOCS_UPDATE_EXISTING_DOCUMENT
label: "Update existing document"
description: "Applies a batch of edits to a specified Google Doc, such as inserting, deleting, or formatting text."
submit: Ejecutar
result: notice
fields:
  - key: document_id
    label: "Document Id"
    type: text
    required: true
```
