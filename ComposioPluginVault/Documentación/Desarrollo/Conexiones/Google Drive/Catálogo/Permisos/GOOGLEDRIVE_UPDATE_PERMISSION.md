---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_UPDATE_PERMISSION"
toolkit: "googledrive"
nombre: "Update permission"
familia: "Permisos"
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
  - "Update permission"
---

# Update permission

Tool `GOOGLEDRIVE_UPDATE_PERMISSION` · escritura · Permisos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"allowFileDiscovery":false,"display_url":"https://drive.google.com/file/d/<file_id>/view","id":"anyoneWithLink","kind":"drive#permission","link_label":"View File in Google Dri

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_UPDATE_PERMISSION
label: "Update permission"
description: "Tool to update a permission with patch semantics."
submit: Ejecutar
result: notice
fields:
  - key: fileId
    label: "File Id"
    type: text
    required: true
  - key: permissionId
    label: "Permission Id"
    type: text
    required: true
  - key: removeExpiration
    label: "Remove Expiration"
    type: toggle
    default: false
  - key: supportsAllDrives
    label: "Supports All Drives"
    type: toggle
    default: false
  - key: transferOwnership
    label: "Transfer Ownership"
    type: toggle
    default: false
  - key: useDomainAdminAccess
    label: "Use Domain Admin Access"
    type: toggle
    default: false
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_UPDATE_PERMISSION
label: "Ejecutar"
args:
  fileId: "<file_id>"
  permissionId: "anyoneWithLink"
  permission: {"role":"reader"}
```
