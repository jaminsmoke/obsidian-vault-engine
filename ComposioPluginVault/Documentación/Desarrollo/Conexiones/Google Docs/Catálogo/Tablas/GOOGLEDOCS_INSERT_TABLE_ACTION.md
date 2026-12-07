---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_INSERT_TABLE_ACTION"
toolkit: "googledocs"
nombre: "Insert table in google doc"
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
  - "Insert table in google doc"
---

# Insert table in google doc

Tool `GOOGLEDOCS_INSERT_TABLE_ACTION` · escritura · Tablas.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> "commentUpdateState":"NO_UPDATES_REQUESTED","displayUrl":"https://docs.google.com/document/d/1YtLrJrvUzObc7W0A71VgiARiKyb6-yAUOtSwYb7uFJc/edit","docum

## Formulario

```composio
type: form
tool: GOOGLEDOCS_INSERT_TABLE_ACTION
label: "Insert table in google doc"
description: "Tool to insert a table into a Google Document."
submit: Ejecutar
result: notice
fields:
  - key: rows
    label: "Rows"
    type: number
    required: true
  - key: columns
    label: "Columns"
    type: number
    required: true
  - key: documentId
    label: "Document Id"
    type: text
    required: true
  - key: index
    label: "Index"
    type: number
  - key: tabId
    label: "Tab Id"
    type: text
  - key: segmentId
    label: "Segment Id"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_INSERT_TABLE_ACTION
label: "Ejecutar"
args:
  documentId: "<document_id>"
  rows: 2
  columns: 2
  index: 1
```
