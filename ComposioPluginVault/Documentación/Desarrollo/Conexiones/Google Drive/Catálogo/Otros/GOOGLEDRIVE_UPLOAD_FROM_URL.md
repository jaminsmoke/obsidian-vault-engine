---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_UPLOAD_FROM_URL"
toolkit: "googledrive"
nombre: "Upload file from url to drive"
familia: "Otros"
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
verificado: true
aliases:
  - "Upload file from url to drive"
---

# Upload file from url to drive

Tool `GOOGLEDRIVE_UPLOAD_FROM_URL` · escritura · Otros.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"createdTime":"2026-12-07T18:54:27.381Z","display_url":"https://docs.google.com/document/d/<file_id>/edit?usp=drivesdk&ouid=103291099623037596344&rtpof=true&sd=true","id":"1JD

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_UPLOAD_FROM_URL
label: "Upload file from url to drive"
description: "Tool to fetch a file from a provided URL server-side and upload it into Google Drive."
submit: Ejecutar
result: notice
fields:
  - key: name
    label: "Name"
    type: text
    required: true
  - key: source_url
    label: "Source Url"
    type: text
    required: true
  - key: mime_type
    label: "Mime Type"
    type: text
  - key: verify_ssl
    label: "Verify Ssl"
    type: toggle
    default: true
  - key: parent_folder_id
    label: "Parent Folder Id"
    type: text
  - key: supports_all_drives
    label: "Supports All Drives"
    type: toggle
    default: true
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_UPLOAD_FROM_URL
label: "Ejecutar"
args:
  source_url: "https://raw.githubusercontent.com/jaminsmoke/obsidian-composio-tools/main/README.md"
  name: "prueba-url.md"
  mime_type: "text/markdown"
```
