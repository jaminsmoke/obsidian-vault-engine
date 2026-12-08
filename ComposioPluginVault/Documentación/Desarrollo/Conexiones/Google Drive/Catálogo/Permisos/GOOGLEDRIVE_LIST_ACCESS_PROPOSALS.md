---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_LIST_ACCESS_PROPOSALS"
toolkit: "googledrive"
nombre: "List access proposals"
familia: "Permisos"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
  - list
  - table
bloque_incompatible:
  - chart
  - timeline
estado: "completado"
verificado: true
aliases:
  - "List access proposals"
---

# List access proposals

Tool `GOOGLEDRIVE_LIST_ACCESS_PROPOSALS` · lectura · Permisos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar. Sin propuestas de acceso en la cuenta; la lista vuelve vacía.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com/file/d/<file_id>/view","link_label":"View File in Google Drive"}

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_LIST_ACCESS_PROPOSALS
label: "List access proposals"
description: "Tool to list pending access proposals on a file."
submit: Ejecutar
result: notice
fields:
  - key: fileId
    label: "File Id"
    type: text
    required: true
  - key: pageSize
    label: "Page Size"
    type: number
  - key: pageToken
    label: "Page Token"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_LIST_ACCESS_PROPOSALS
label: "Ejecutar"
args:
  fileId: "<file_id>"
```
