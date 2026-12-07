---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_INSERT_TEXT_ACTION"
toolkit: "googledocs"
nombre: "Insert text into document"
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
estado: "completado"
aliases:
  - "Insert text into document"
---

# Insert text into document

Tool `GOOGLEDOCS_INSERT_TEXT_ACTION` · escritura · Texto.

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
tool: GOOGLEDOCS_INSERT_TEXT_ACTION
label: "Insert text into document"
description: "Tool to insert a string of text at a specified location within a Google Document."
submit: Ejecutar
result: notice
fields:
  - key: document_id
    label: "Document Id"
    type: text
    required: true
  - key: text_to_insert
    label: "Text To Insert"
    type: textarea
    required: true
  - key: tab_id
    label: "Tab Id"
    type: text
  - key: segment_id
    label: "Segment Id"
    type: text
  - key: append_to_end
    label: "Append To End"
    type: toggle
  - key: insertion_index
    label: "Insertion Index"
    type: number
```

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_INSERT_TEXT_ACTION
label: "Ejecutar"
args:
  document_id: "<document_id>"
  text_to_insert: "Texto nuevo"
  append_to_end: true
```
