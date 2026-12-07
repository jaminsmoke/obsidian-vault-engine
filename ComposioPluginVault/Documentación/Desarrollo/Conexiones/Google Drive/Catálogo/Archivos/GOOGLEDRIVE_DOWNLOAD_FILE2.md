---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_DOWNLOAD_FILE2"
toolkit: "googledrive"
nombre: "Download file content (deprecated)"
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
  - "Download file content (deprecated)"
---

# Download file content (deprecated)

Tool `GOOGLEDRIVE_DOWNLOAD_FILE2` · lectura · Archivos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_DOWNLOAD_FILE2
label: "Download file content (deprecated)"
description: "DEPRECATED: Use GOOGLEDRIVE_DOWNLOAD_FILE_OPERATION instead."
submit: Ejecutar
result: notice
fields:
  - key: file_id
    label: "File Id"
    type: text
    required: true
```
