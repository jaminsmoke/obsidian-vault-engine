---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_DELETE_CONTENT_RANGE"
toolkit: "googledocs"
nombre: "Delete content range in document"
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
  - "Delete content range in document"
---

# Delete content range in document

Tool `GOOGLEDOCS_DELETE_CONTENT_RANGE` · escritura · Texto.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el documento conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLEDOCS_DELETE_CONTENT_RANGE
label: "Delete content range in document"
description: "Tool to delete a range of content from a Google Document."
submit: Ejecutar
result: notice
fields:
  - key: document_id
    label: "Document Id"
    type: text
    required: true
```
