---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_CREATE_PARAGRAPH_BULLETS"
toolkit: "googledocs"
nombre: "Create paragraph bullets"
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
  - "Create paragraph bullets"
---

# Create paragraph bullets

Tool `GOOGLEDOCS_CREATE_PARAGRAPH_BULLETS` · escritura · Estilo.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el documento conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLEDOCS_CREATE_PARAGRAPH_BULLETS
label: "Create paragraph bullets"
description: "Tool to add bullets to paragraphs within a specified range in a Google Document."
submit: Ejecutar
result: notice
fields:
  - key: document_id
    label: "Document Id"
    type: text
    required: true
  - key: tabId
    label: "Tab Id"
    type: text
```
