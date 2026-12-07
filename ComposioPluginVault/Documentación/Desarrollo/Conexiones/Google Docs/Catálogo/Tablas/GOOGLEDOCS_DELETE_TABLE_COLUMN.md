---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_DELETE_TABLE_COLUMN"
toolkit: "googledocs"
nombre: "Delete table column"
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
  - "Delete table column"
---

# Delete table column

Tool `GOOGLEDOCS_DELETE_TABLE_COLUMN` · escritura · Tablas.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> "commentUpdateState":"NO_UPDATES_REQUESTED","display_url":"https://docs.google.com/document/d/1YtLrJrvUzObc7W0A71VgiARiKyb6-yAUOtSwYb7uFJc/edit","docu

## Formulario

```composio
type: form
tool: GOOGLEDOCS_DELETE_TABLE_COLUMN
label: "Delete table column"
description: "Tool to delete a column from a table in a Google Document."
submit: Ejecutar
result: notice
fields:
  - key: document_id
    label: "Document Id"
    type: text
    required: true
```

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_DELETE_TABLE_COLUMN
label: "Ejecutar"
args:
  document_id: "<document_id>"
  requests: [{"deleteTableColumn":{"tableCellLocation":{"tableStartLocation":{"index":1},"rowIndex":0,"columnIndex":1}}}]
```
