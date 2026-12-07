---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_DELETE_TABLE_ROW"
toolkit: "googledocs"
nombre: "Delete table row"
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
  - "Delete table row"
---

# Delete table row

Tool `GOOGLEDOCS_DELETE_TABLE_ROW` · escritura · Tablas.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. `tableCellLocation` lleva `tableStartLocation.index`, `rowIndex` y `columnIndex`. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> "commentUpdateState":"NO_UPDATES_REQUESTED","display_url":"https://docs.google.com/document/d/1YtLrJrvUzObc7W0A71VgiARiKyb6-yAUOtSwYb7uFJc/edit","docu

## Formulario

```composio
type: form
tool: GOOGLEDOCS_DELETE_TABLE_ROW
label: "Delete table row"
description: "Tool to delete a row from a table in a Google Document."
submit: Ejecutar
result: notice
fields:
  - key: documentId
    label: "Document Id"
    type: text
    required: true
```

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_DELETE_TABLE_ROW
label: "Ejecutar"
args:
  documentId: "<document_id>"
  tableCellLocation: {"tableStartLocation":{"index":1},"rowIndex":1,"columnIndex":0}
```
