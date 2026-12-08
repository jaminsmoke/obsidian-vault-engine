---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_DELETE_REVISION"
toolkit: "googledrive"
nombre: "Delete revision"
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
verificado: true
aliases:
  - "Delete revision"
---

# Delete revision

Tool `GOOGLEDRIVE_DELETE_REVISION` · escritura · Revisiones.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com/file/d/<file_id>/view","link_label":"View File in Google Drive","message":"Revision deleted successfully","success":true}

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_DELETE_REVISION
label: "Delete revision"
description: "Tool to permanently delete a file revision."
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
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_DELETE_REVISION
label: "Ejecutar"
args:
  file_id: "<file_id>"
  revision_id: "<file_id>"
```
