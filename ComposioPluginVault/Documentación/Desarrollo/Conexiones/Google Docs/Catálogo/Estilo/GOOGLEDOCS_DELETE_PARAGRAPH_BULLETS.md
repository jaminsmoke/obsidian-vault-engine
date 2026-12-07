---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_DELETE_PARAGRAPH_BULLETS"
toolkit: "googledocs"
nombre: "Delete paragraph bullets"
familia: "Estilo"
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
  - "Delete paragraph bullets"
---

# Delete paragraph bullets

Tool `GOOGLEDOCS_DELETE_PARAGRAPH_BULLETS` · escritura · Estilo.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el documento conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLEDOCS_DELETE_PARAGRAPH_BULLETS
label: "Delete paragraph bullets"
description: "Tool to remove bullets from paragraphs within a specified range in a Google Document."
submit: Ejecutar
result: notice
fields:
  - key: document_id
    label: "Document Id"
    type: text
    required: true
  - key: tab_id
    label: "Tab Id"
    type: text
```
