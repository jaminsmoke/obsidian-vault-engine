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
estado: "parcial"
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
- **Limitaciones**: Sin verificar contra el documento conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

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
