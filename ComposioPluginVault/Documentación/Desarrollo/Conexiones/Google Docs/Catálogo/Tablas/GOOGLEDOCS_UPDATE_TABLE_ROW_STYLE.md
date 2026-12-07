---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_UPDATE_TABLE_ROW_STYLE"
toolkit: "googledocs"
nombre: "Update table row style"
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
  - "Update table row style"
---

# Update table row style

Tool `GOOGLEDOCS_UPDATE_TABLE_ROW_STYLE` · escritura · Tablas.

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
tool: GOOGLEDOCS_UPDATE_TABLE_ROW_STYLE
label: "Update table row style"
description: "Updates the style of selected rows in a Google Document table, including minimum row height and overflow prevention."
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
tool: GOOGLEDOCS_UPDATE_TABLE_ROW_STYLE
label: "Ejecutar"
args:
  documentId: "<document_id>"
  updateTableRowStyle: {"tableStartLocation":{"index":1},"rowIndex":0,"tableRowStyle":{"minRowHeight":{"magnitude":20,"unit":"PT"}},"fields":"minRowHeight"}
```
