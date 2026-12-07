---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_CREATE_DRIVE_FILE"
toolkit: "googledocs"
nombre: "Create drive file"
familia: "Drive"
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
  - "Create drive file"
---

# Create drive file

Tool `GOOGLEDOCS_CREATE_DRIVE_FILE` · escritura · Drive.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. Solo metadatos: crea el archivo vacío en Drive, sin contenido. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> "createdTime":"2026-12-07T18:31:35.080Z","id":"1iUDoChYwM3GTXYRWqNeqKvm4AshYAZPTO5TetBwZd7k","mimeType":"application/vnd.google-apps.document","modifi

## Formulario

```composio
type: form
tool: GOOGLEDOCS_CREATE_DRIVE_FILE
label: "Create drive file"
description: "Create a metadata-only Google Drive file, folder, or shortcut."
submit: Ejecutar
result: notice
fields:
  - key: name
    label: "Name"
    type: text
  - key: fields
    label: "Fields"
    type: text
    default: "id,name,mimeType,description,starred,parents,properties,appProperties,shortcutDetails,createdTime,modifiedTime,webViewLink"
  - key: starred
    label: "Starred"
    type: toggle
  - key: mime_type
    label: "Mime Type"
    type: text
  - key: description
    label: "Description"
    type: textarea
  - key: parent_folder_id
    label: "Parent Folder Id"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_CREATE_DRIVE_FILE
label: "Ejecutar"
args:
  name: "Archivo nuevo"
  mime_type: "application/vnd.google-apps.document"
```
