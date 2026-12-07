---
tags:
  - composio
  - notion-tool
slug: "NOTION_CREATE_FILE_UPLOAD"
toolkit: "notion"
nombre: "Create Notion file upload"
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
estado: "completado"
aliases:
  - "Create Notion file upload"
---

# Create Notion file upload

Tool `NOTION_CREATE_FILE_UPLOAD` · escritura · Archivos.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "archived":false,"content_length":null,"content_type":"text/plain","created_by":{"id":"42d41ebe-623c-8120-a8a6-00277e4af604","type":"bot"},"created_ti

## Formulario

```composio
type: form
tool: NOTION_CREATE_FILE_UPLOAD
label: "Create Notion file upload"
description: "Creates a Notion FileUpload object for a direct, multipart, or external URL upload. Direct uploads require subsequent steps to send file contents and attach the uploaded file."
submit: Ejecutar
result: notice
fields:
  - key: mode
    label: "Mode"
    type: select
    options:
      - "single_part"
      - "multi_part"
      - "external_url"
    placeholder: "single_part"
  - key: filename
    label: "Filename"
    placeholder: "image.png"
  - key: content_type
    label: "Content Type"
    type: textarea
    placeholder: "image/png"
  - key: external_url
    label: "External Url"
    placeholder: "https://example.com/image.jpg"
  - key: number_of_parts
    label: "Number Of Parts"
    type: number
```
