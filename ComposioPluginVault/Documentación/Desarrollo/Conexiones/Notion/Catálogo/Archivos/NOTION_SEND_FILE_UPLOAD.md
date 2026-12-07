---
tags:
  - composio
  - notion-tool
slug: "NOTION_SEND_FILE_UPLOAD"
toolkit: "notion"
nombre: "Send file upload"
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
  - "Send file upload"
---

# Send file upload

Tool `NOTION_SEND_FILE_UPLOAD` · escritura · Archivos.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026. Argumentos que el formulario no cubre por ser estructurados: `file`.

> [!note] Respuesta verificada
> "archived":false,"content_length":6,"content_type":"text/plain","created_by":{"id":"42d41ebe-623c-8120-a8a6-00277e4af604","type":"bot"},"created_time"

## Formulario

```composio
type: form
tool: NOTION_SEND_FILE_UPLOAD
label: "Send file upload"
description: "Tool to transmit file contents to Notion for a file upload object. Use after creating a file upload object to send the actual file data."
submit: Ejecutar
result: notice
fields:
  - key: file_upload_id
    label: "File Upload Id"
    required: true
    placeholder: "2ca8d5ed-53a6-81b9-812e-00b2d59c16b4"
  - key: part_number
    label: "Part Number"
    type: number
  - key: file_content_base64
    label: "File Content Base64"
    type: textarea
```
