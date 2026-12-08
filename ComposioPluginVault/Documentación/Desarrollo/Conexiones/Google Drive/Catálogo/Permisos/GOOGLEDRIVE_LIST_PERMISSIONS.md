---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_LIST_PERMISSIONS"
toolkit: "googledrive"
nombre: "List permissions"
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
  - "List permissions"
---

# List permissions

Tool `GOOGLEDRIVE_LIST_PERMISSIONS` · lectura · Permisos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com/file/d/<file_id>/view","kind":"drive#permissionList","link_label":"View File in Google Drive","permissions":[{"allowFileDiscovery":fals

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_LIST_PERMISSIONS
label: "List permissions"
description: "Lists a page of permissions for a file or shared drive."
submit: Ejecutar
result: notice
fields:
  - key: fileId
    label: "File Id"
    type: text
    required: true
  - key: fields
    label: "Fields"
    type: text
  - key: pageSize
    label: "Page Size"
    type: number
  - key: pageToken
    label: "Page Token"
    type: text
  - key: supportsAllDrives
    label: "Supports All Drives"
    type: toggle
  - key: useDomainAdminAccess
    label: "Use Domain Admin Access"
    type: toggle
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_LIST_PERMISSIONS
label: "Ejecutar"
args:
  fileId: "<file_id>"
```
