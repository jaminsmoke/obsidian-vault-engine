---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_UPDATE_DOCUMENT_BATCH"
toolkit: "googledocs"
nombre: "Update document batch (deprecated)"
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
  - "Update document batch (deprecated)"
---

# Update document batch (deprecated)

Tool `GOOGLEDOCS_UPDATE_DOCUMENT_BATCH` · escritura · Texto.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el documento conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLEDOCS_UPDATE_DOCUMENT_BATCH
label: "Update document batch (deprecated)"
description: "Applies a batch of updates to a Google Document, such as inserting text, updating styles, and modifying tables or document structure."
submit: Ejecutar
result: notice
fields:
  - key: document_id
    label: "Document Id"
    type: text
    required: true
```
