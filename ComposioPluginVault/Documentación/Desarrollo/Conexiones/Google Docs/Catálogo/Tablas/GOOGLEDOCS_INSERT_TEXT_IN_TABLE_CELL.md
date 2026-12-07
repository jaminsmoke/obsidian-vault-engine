---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_INSERT_TEXT_IN_TABLE_CELL"
toolkit: "googledocs"
nombre: "Insert text in table cell"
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
  - "Insert text in table cell"
---

# Insert text in table cell

Tool `GOOGLEDOCS_INSERT_TEXT_IN_TABLE_CELL` · escritura · Tablas.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. `table_start_index` es el `startIndex` del nodo `table` que devuelve `GET_DOCUMENT_BY_ID`. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> "cell_index":5,"display_url":"https://docs.google.com/document/d/1YtLrJrvUzObc7W0A71VgiARiKyb6-yAUOtSwYb7uFJc/edit","documentId":"1YtLrJrvUzObc7W0A71V

## Formulario

```composio
type: form
tool: GOOGLEDOCS_INSERT_TEXT_IN_TABLE_CELL
label: "Insert text in table cell"
description: "Insert text into a Google Docs table using the table's start index and zero-based row and column positions."
submit: Ejecutar
result: notice
fields:
  - key: text
    label: "Text"
    type: textarea
    required: true
  - key: row_index
    label: "Row Index"
    type: number
    required: true
  - key: document_id
    label: "Document Id"
    type: text
    required: true
  - key: column_index
    label: "Column Index"
    type: number
    required: true
  - key: table_start_index
    label: "Table Start Index"
    type: number
    required: true
  - key: tabId
    label: "Tab Id"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_INSERT_TEXT_IN_TABLE_CELL
label: "Ejecutar"
args:
  document_id: "<document_id>"
  text: "celda"
  table_start_index: 1
  row_index: 0
  column_index: 0
```
