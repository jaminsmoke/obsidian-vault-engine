---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_UPDATE_FILE_REVISION_METADATA"
toolkit: "googledrive"
nombre: "Update file revision metadata"
familia: "Revisiones"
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
  - "Update file revision metadata"
---

# Update file revision metadata

Tool `GOOGLEDRIVE_UPDATE_FILE_REVISION_METADATA` · escritura · Revisiones.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com/file/d/<file_id>/view","id":"0ByuwS1LzHumgMzdsYlQxQS9CL3hnQ0dScGc2WHppaUtXZmhrPQ","kind":"drive#revision","link_label":"View File in Go

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_UPDATE_FILE_REVISION_METADATA
label: "Update file revision metadata"
description: "Updates ONLY the metadata properties of a specific file revision (keepForever, published, publishAuto, publishedOutsideDomain)."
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
  - key: published
    label: "Published"
    type: toggle
  - key: keepForever
    label: "Keep Forever"
    type: toggle
  - key: publishAuto
    label: "Publish Auto"
    type: toggle
  - key: publishedOutsideDomain
    label: "Published Outside Domain"
    type: toggle
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_UPDATE_FILE_REVISION_METADATA
label: "Ejecutar"
args:
  file_id: "<file_id>"
  revision_id: "<file_id>"
  keepForever: true
```
