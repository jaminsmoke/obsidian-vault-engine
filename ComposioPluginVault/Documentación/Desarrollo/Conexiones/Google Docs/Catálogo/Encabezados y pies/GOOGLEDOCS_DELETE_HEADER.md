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
estado: "completado"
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
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> "display_url":"https://docs.google.com/document/d/1YtLrJrvUzObc7W0A71VgiARiKyb6-yAUOtSwYb7uFJc/edit","document_id":"1YtLrJrvUzObc7W0A71VgiARiKyb6-yAUO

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

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_DELETE_HEADER
label: "Ejecutar"
args:
  document_id: "<document_id>"
  header_id: "<header_id>"
```
