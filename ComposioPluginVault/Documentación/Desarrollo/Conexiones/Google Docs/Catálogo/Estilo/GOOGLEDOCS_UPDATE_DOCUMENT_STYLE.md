---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_UPDATE_DOCUMENT_STYLE"
toolkit: "googledocs"
nombre: "Update document style"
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
  - "Update document style"
---

# Update document style

Tool `GOOGLEDOCS_UPDATE_DOCUMENT_STYLE` · escritura · Estilo.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el documento conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLEDOCS_UPDATE_DOCUMENT_STYLE
label: "Update document style"
description: "Tool to update the overall document style, such as page size, margins, and default text direction."
submit: Ejecutar
result: notice
fields:
  - key: document_id
    label: "Document Id"
    type: text
    required: true
  - key: fields
    label: "Fields"
    type: text
    default: "*"
  - key: tab_id
    label: "Tab Id"
    type: text
```
