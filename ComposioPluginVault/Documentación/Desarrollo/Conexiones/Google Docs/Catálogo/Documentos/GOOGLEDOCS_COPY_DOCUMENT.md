---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_COPY_DOCUMENT"
toolkit: "googledocs"
nombre: "Copy google document"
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
estado: "completado"
aliases:
  - "Copy google document"
---

# Copy google document

Tool `GOOGLEDOCS_COPY_DOCUMENT` · escritura · Documentos.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> "display_url":"https://docs.google.com/document/d/1YNZD1QGvG4uRcgVpYTRHNLrwWF2sQHRF2yhOeJD6Buk/edit","id":"1YNZD1QGvG4uRcgVpYTRHNLrwWF2sQHRF2yhOeJD6Bu

## Formulario

```composio
type: form
tool: GOOGLEDOCS_COPY_DOCUMENT
label: "Copy google document"
description: "Tool to create a copy of an existing Google Document."
submit: Ejecutar
result: notice
fields:
  - key: document_id
    label: "Document Id"
    type: text
    required: true
  - key: title
    label: "Title"
    type: text
  - key: include_shared_drives
    label: "Include Shared Drives"
    type: toggle
    default: "true"
```

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_COPY_DOCUMENT
label: "Ejecutar"
args:
  document_id: "<document_id>"
  title: "Copia de la prueba"
```
