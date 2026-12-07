---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_CREATE_SHORTCUT_TO_FILE"
toolkit: "googledrive"
nombre: "Create shortcut to file/folder"
familia: "Archivos"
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
  - "Create shortcut to file/folder"
---

# Create shortcut to file/folder

Tool `GOOGLEDRIVE_CREATE_SHORTCUT_TO_FILE` · escritura · Archivos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_CREATE_SHORTCUT_TO_FILE
label: "Create shortcut to file/folder"
description: "Tool to create a shortcut to a file or folder in Google Drive."
submit: Ejecutar
result: notice
fields:
  - key: name
    label: "Name"
    type: text
    required: true
  - key: target_id
    label: "Target Id"
    type: text
    required: true
  - key: includeLabels
    label: "Include Labels"
    type: text
  - key: supportsAllDrives
    label: "Supports All Drives"
    type: toggle
  - key: keepRevisionForever
    label: "Keep Revision Forever"
    type: toggle
  - key: ignoreDefaultVisibility
    label: "Ignore Default Visibility"
    type: toggle
```
