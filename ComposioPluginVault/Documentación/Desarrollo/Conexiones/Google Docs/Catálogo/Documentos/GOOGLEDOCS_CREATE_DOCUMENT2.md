---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_CREATE_DOCUMENT2"
toolkit: "googledocs"
nombre: "Create blank document (deprecated)"
familia: "Documentos"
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
  - "Create blank document (deprecated)"
---

# Create blank document (deprecated)

Tool `GOOGLEDOCS_CREATE_DOCUMENT2` · escritura · Documentos.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el documento conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLEDOCS_CREATE_DOCUMENT2
label: "Create blank document (deprecated)"
description: "DEPRECATED: Use GOOGLEDOCS_CREATE_DOCUMENT instead."
submit: Ejecutar
result: notice
fields:
  - key: title
    label: "Title"
    type: text
    required: true
```
