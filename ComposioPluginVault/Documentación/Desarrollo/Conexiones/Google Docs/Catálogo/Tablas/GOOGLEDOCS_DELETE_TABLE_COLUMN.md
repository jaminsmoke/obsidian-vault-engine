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
estado: "parcial"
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
- **Limitaciones**: Sin verificar contra el documento conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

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
