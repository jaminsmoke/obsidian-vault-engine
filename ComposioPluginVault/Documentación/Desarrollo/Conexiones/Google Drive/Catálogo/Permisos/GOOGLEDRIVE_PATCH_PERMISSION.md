---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_PATCH_PERMISSION"
toolkit: "googledrive"
nombre: "Patch permission"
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
  - "Patch permission"
---

# Patch permission

Tool `GOOGLEDRIVE_PATCH_PERMISSION` · escritura · Permisos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_PATCH_PERMISSION
label: "Patch permission"
description: "Tool to update a permission using patch semantics."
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
  - key: role
    label: "PermissionRole"
    type: select
    options:
      - owner
      - organizer
      - fileOrganizer
      - writer
      - reader
  - key: with_link
    label: "With Link"
    type: toggle
  - key: expiration_date
    label: "Expiration Date"
    type: text
  - key: remove_expiration
    label: "Remove Expiration"
    type: toggle
```
