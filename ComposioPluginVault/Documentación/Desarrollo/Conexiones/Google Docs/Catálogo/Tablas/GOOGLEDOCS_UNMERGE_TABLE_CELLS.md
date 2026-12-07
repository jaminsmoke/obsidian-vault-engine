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
estado: "parcial"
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
- **Limitaciones**: Sin verificar contra el documento conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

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
