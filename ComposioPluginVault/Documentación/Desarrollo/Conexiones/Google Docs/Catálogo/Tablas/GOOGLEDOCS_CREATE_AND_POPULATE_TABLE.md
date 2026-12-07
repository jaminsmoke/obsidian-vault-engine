---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_CREATE_AND_POPULATE_TABLE"
toolkit: "googledocs"
nombre: "Create and populate table in google doc"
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
  - "Create and populate table in google doc"
---

# Create and populate table in google doc

Tool `GOOGLEDOCS_CREATE_AND_POPULATE_TABLE` · escritura · Tablas.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. `cellData` es una matriz de filas; `index` es opcional y por defecto inserta al final. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> "cellsPopulated":4,"displayUrl":"https://docs.google.com/document/d/1YtLrJrvUzObc7W0A71VgiARiKyb6-yAUOtSwYb7uFJc/edit","documentId":"1YtLrJrvUzObc7W0A

## Formulario

```composio
type: form
tool: GOOGLEDOCS_CREATE_AND_POPULATE_TABLE
label: "Create and populate table in google doc"
description: "Creates a table in a Google Document and attempts to populate its cells with the provided text."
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
tool: GOOGLEDOCS_CREATE_AND_POPULATE_TABLE
label: "Ejecutar"
args:
  documentId: "<document_id>"
  rows: 2
  columns: 2
  cellData: [["A1","B1"],["A2","B2"]]
```
