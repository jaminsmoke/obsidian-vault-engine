---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_GET_PERMISSION"
toolkit: "googledrive"
nombre: "Get permission"
familia: "Permisos"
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
estado: "parcial"
aliases:
  - "Get permission"
---

# Get permission

Tool `GOOGLEDRIVE_GET_PERMISSION` · lectura · Permisos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_GET_PERMISSION
label: "Get permission"
description: "Gets a permission by ID."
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
  - key: fields
    label: "Fields"
    type: text
  - key: supports_all_drives
    label: "Supports All Drives"
    type: toggle
  - key: use_domain_admin_access
    label: "Use Domain Admin Access"
    type: toggle
```
