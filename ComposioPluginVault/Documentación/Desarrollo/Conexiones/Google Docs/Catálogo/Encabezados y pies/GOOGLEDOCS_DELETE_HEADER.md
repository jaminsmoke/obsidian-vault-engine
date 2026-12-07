---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_DELETE_HEADER"
toolkit: "googledocs"
nombre: "Delete header"
familia: "Encabezados y pies"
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
  - "Delete header"
---

# Delete header

Tool `GOOGLEDOCS_DELETE_HEADER` · escritura · Encabezados y pies.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el documento conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLEDOCS_DELETE_HEADER
label: "Delete header"
description: "Deletes a specified header by ID from a Google Document, optionally targeting a document tab."
submit: Ejecutar
result: notice
fields:
  - key: header_id
    label: "Header Id"
    type: text
    required: true
  - key: document_id
    label: "Document Id"
    type: text
    required: true
  - key: tab_id
    label: "Tab Id"
    type: text
```
