---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_REPLACE_IMAGE"
toolkit: "googledocs"
nombre: "Replace image in document"
familia: "Imágenes"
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
  - "Replace image in document"
---

# Replace image in document

Tool `GOOGLEDOCS_REPLACE_IMAGE` · escritura · Imágenes.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el documento conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLEDOCS_REPLACE_IMAGE
label: "Replace image in document"
description: "Tool to replace a specific image in a document with a new image from a URI."
submit: Ejecutar
result: notice
fields:
  - key: document_id
    label: "Document Id"
    type: text
    required: true
```
