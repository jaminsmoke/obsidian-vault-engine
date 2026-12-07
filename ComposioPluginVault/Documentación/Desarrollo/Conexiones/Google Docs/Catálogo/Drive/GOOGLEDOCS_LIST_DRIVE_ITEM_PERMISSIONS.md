---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_LIST_DRIVE_ITEM_PERMISSIONS"
toolkit: "googledocs"
nombre: "List drive item permissions"
familia: "Drive"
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
estado: "parcial"
aliases:
  - "List drive item permissions"
---

# List drive item permissions

Tool `GOOGLEDOCS_LIST_DRIVE_ITEM_PERMISSIONS` · lectura · Drive.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el documento conectado: la ficha sale del esquema, falta ejecutarla. Devolución directa de la API; los argumentos estructurados van en el formulario solo si son simples.

## Formulario

```composio
type: form
tool: GOOGLEDOCS_LIST_DRIVE_ITEM_PERMISSIONS
label: "List drive item permissions"
description: "List permissions for a Google Drive file, folder, or shared drive."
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
    default: "kind,nextPageToken,permissions(id,type,role,emailAddress,displayName,domain,allowFileDiscovery,expirationTime,deleted,pendingOwner,permissionDetails)"
  - key: pageSize
    label: "Page Size"
    type: number
  - key: pageToken
    label: "Page Token"
    type: text
  - key: supportsAllDrives
    label: "Supports All Drives"
    type: toggle
    default: "true"
  - key: useDomainAdminAccess
    label: "Use Domain Admin Access"
    type: toggle
    default: "false"
```
