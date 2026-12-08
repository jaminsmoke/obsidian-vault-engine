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
estado: "completado"
verificado: true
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
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"allowFileDiscovery":false,"display_url":"https://drive.google.com/file/d/<file_id>/view","id":"anyoneWithLink","kind":"drive#permission","link_label":"View File in Google Dri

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

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_GET_PERMISSION
label: "Ejecutar"
args:
  file_id: "<file_id>"
  permission_id: "anyoneWithLink"
```
