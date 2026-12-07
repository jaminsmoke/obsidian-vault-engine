---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_DELETE_PERMISSION"
toolkit: "googledrive"
nombre: "Delete permission"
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
estado: "parcial"
aliases:
  - "Delete permission"
---

# Delete permission

Tool `GOOGLEDRIVE_DELETE_PERMISSION` · escritura · Permisos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_DELETE_PERMISSION
label: "Delete permission"
description: "Deletes a specified permission from a file or shared drive by permission ID; deleting other permissions does not remove an existing public-access permission."
submit: Ejecutar
result: notice
fields:
  - key: file_id
    label: "File Id"
    type: text
    required: true
  - key: permission_id
    label: "Permission Id"
    type: text
    required: true
  - key: supportsAllDrives
    label: "Supports All Drives"
    type: toggle
  - key: useDomainAdminAccess
    label: "Use Domain Admin Access"
    type: toggle
```
