---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_GET_REVISION"
toolkit: "googledrive"
nombre: "Get revision"
familia: "Revisiones"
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
estado: "completado"
aliases:
  - "Get revision"
---

# Get revision

Tool `GOOGLEDRIVE_GET_REVISION` · lectura · Revisiones.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com/file/d/<file_id>/view","id":"0ByuwS1LzHumgMzdsYlQxQS9CL3hnQ0dScGc2WHppaUtXZmhrPQ","kind":"drive#revision","link_label":"View File in Go

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_GET_REVISION
label: "Get revision"
description: "Tool to get a specific revision's metadata (name, modifiedTime, keepForever, etc.) by revision ID."
submit: Ejecutar
result: notice
fields:
  - key: file_id
    label: "File Id"
    type: text
    required: true
  - key: revision_id
    label: "Revision Id"
    type: text
    required: true
  - key: acknowledge_abuse
    label: "Acknowledge Abuse"
    type: toggle
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_GET_REVISION
label: "Ejecutar"
args:
  file_id: "<file_id>"
  revision_id: "<file_id>"
```
