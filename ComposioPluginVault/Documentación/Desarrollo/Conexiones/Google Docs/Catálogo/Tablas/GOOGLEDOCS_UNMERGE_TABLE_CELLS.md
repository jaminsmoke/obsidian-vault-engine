---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_UNMERGE_TABLE_CELLS"
toolkit: "googledocs"
nombre: "Unmerge table cells"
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
  - "Unmerge table cells"
---

# Unmerge table cells

Tool `GOOGLEDOCS_UNMERGE_TABLE_CELLS` · escritura · Tablas.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. Devuelve `replies` vacías si la celda no estaba combinada; la tool no crea combinaciones. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> "commentUpdateState":"NO_UPDATES_REQUESTED","display_url":"https://docs.google.com/document/d/1YtLrJrvUzObc7W0A71VgiARiKyb6-yAUOtSwYb7uFJc/edit","docu

## Formulario

```composio
type: form
tool: GOOGLEDOCS_UNMERGE_TABLE_CELLS
label: "Unmerge table cells"
description: "Tool to unmerge previously merged cells in a table."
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
tool: GOOGLEDOCS_UNMERGE_TABLE_CELLS
label: "Ejecutar"
args:
  documentId: "<document_id>"
  tableRange: {"tableCellLocation":{"tableStartLocation":{"index":1},"rowIndex":0,"columnIndex":0},"rowSpan":1,"columnSpan":1}
```
