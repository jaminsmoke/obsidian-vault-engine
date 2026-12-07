---
tags:
  - composio
  - notion-tool
slug: "NOTION_COMPLETE_FILE_UPLOAD"
toolkit: "notion"
nombre: "Complete file upload"
familia: "Archivos"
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
  - "Complete file upload"
---

# Complete file upload

Tool `NOTION_COMPLETE_FILE_UPLOAD` · escritura · Archivos.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: La cuenta está en plan gratuito: Notion rechaza las subidas multiparte, así que `complete` solo aplica a ese modo. Las de una parte sí funcionan.

## Formulario

```composio
type: form
tool: NOTION_COMPLETE_FILE_UPLOAD
label: "Complete file upload"
description: "Finalize a multipart Notion file upload after every part has been sent."
submit: Ejecutar
result: notice
fields:
  - key: file_upload_id
    label: "File Upload Id"
    required: true
    placeholder: "a02fc1d3-db8b-45c5-a222-27595b15aea7"
```
