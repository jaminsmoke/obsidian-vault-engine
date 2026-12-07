---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_CREATE_FOOTNOTE"
toolkit: "googledocs"
nombre: "Create footnote"
familia: "Encabezados y pies"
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
  - "Create footnote"
---

# Create footnote

Tool `GOOGLEDOCS_CREATE_FOOTNOTE` · escritura · Encabezados y pies.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el documento conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLEDOCS_CREATE_FOOTNOTE
label: "Create footnote"
description: "Tool to create a new footnote in a Google Document."
submit: Ejecutar
result: notice
fields:
  - key: documentId
    label: "Document Id"
    type: text
    required: true
```
