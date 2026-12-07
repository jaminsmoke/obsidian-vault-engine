---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_INSERT_IMAGE_IN_TABLE_CELL"
toolkit: "googledocs"
nombre: "Insert image in table cell"
familia: "Tablas"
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
  - "Insert image in table cell"
---

# Insert image in table cell

Tool `GOOGLEDOCS_INSERT_IMAGE_IN_TABLE_CELL` · escritura · Tablas.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. La ubicación va anidada: `table_cell_location: {table_start_index, row_index, column_index}`. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> "display_url":"https://docs.google.com/document/d/1YtLrJrvUzObc7W0A71VgiARiKyb6-yAUOtSwYb7uFJc/edit","documentId":"1YtLrJrvUzObc7W0A71VgiARiKyb6-yAUOt

## Formulario

```composio
type: form
tool: GOOGLEDOCS_INSERT_IMAGE_IN_TABLE_CELL
label: "Insert image in table cell"
description: "Inserts an image from a URI at a position in a Google Document table cell identified by table start index, row and column."
submit: Ejecutar
result: notice
fields:
  - key: uri
    label: "Uri"
    type: text
    required: true
  - key: document_id
    label: "Document Id"
    type: text
    required: true
  - key: cell_content_index
    label: "Cell Content Index"
    type: number
```

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_INSERT_IMAGE_IN_TABLE_CELL
label: "Ejecutar"
args:
  document_id: "<document_id>"
  uri: "https://placehold.co/120x60.png"
  table_cell_location: {"table_start_index":1,"row_index":0,"column_index":0}
```
