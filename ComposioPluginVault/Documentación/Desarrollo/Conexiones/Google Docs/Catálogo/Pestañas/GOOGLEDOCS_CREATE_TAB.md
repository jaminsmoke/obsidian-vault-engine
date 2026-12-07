---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_CREATE_TAB"
toolkit: "googledocs"
nombre: "Create document tab"
familia: "Pestañas"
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
  - "Create document tab"
---

# Create document tab

Tool `GOOGLEDOCS_CREATE_TAB` · escritura · Pestañas.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el documento conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLEDOCS_CREATE_TAB
label: "Create document tab"
description: "Creates a new tab in a Google Docs document."
submit: Ejecutar
result: notice
fields:
  - key: document_id
    label: "Document Id"
    type: text
    required: true
```
