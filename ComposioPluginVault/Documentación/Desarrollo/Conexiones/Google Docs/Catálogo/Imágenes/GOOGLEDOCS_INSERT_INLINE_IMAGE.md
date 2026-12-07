---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_INSERT_INLINE_IMAGE"
toolkit: "googledocs"
nombre: "Insert inline image"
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
estado: "completado"
aliases:
  - "Insert inline image"
---

# Insert inline image

Tool `GOOGLEDOCS_INSERT_INLINE_IMAGE` · escritura · Imágenes.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> "display_url":"https://docs.google.com/document/d/1YtLrJrvUzObc7W0A71VgiARiKyb6-yAUOtSwYb7uFJc/edit","objectId":"kix.i8qq7tmrg2t7"

## Formulario

```composio
type: form
tool: GOOGLEDOCS_INSERT_INLINE_IMAGE
label: "Insert inline image"
description: "Tool to insert an image from a given URI at a specified location in a Google Document as an inline image."
submit: Ejecutar
result: notice
fields:
  - key: uri
    label: "Uri"
    type: text
    required: true
  - key: documentId
    label: "Document Id"
    type: text
    required: true
```

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_INSERT_INLINE_IMAGE
label: "Ejecutar"
args:
  documentId: "<document_id>"
  uri: "https://placehold.co/120x60.png"
  location: {"index":1}
```
