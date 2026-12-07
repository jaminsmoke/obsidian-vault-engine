---
tags:
  - composio
  - notion-tool
slug: "NOTION_RETRIEVE_FILE_UPLOAD"
toolkit: "notion"
nombre: "Retrieve Notion file upload"
familia: "Archivos"
tipo: "lectura"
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
  - "Retrieve Notion file upload"
---

# Retrieve Notion file upload

Tool `NOTION_RETRIEVE_FILE_UPLOAD` · lectura · Archivos.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el workspace: la ficha está creada desde el esquema, falta ejecutarla.

## Formulario

```composio
type: form
tool: NOTION_RETRIEVE_FILE_UPLOAD
label: "Retrieve Notion file upload"
description: "Tool to retrieve details of a Notion File Upload object by its identifier. Use when you need to check the status or details of an existing file upload."
submit: Ejecutar
result: notice
fields:
  - key: file_upload_id
    label: "File Upload Id"
    required: true
    placeholder: "2ca8d5ed-53a6-81f7-b5a0-00b20e08ccf3"
```
