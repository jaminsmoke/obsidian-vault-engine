---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_ADD_PARENT"
toolkit: "googledrive"
nombre: "Insert file parent (v2)"
familia: "Carpetas"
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
  - "Insert file parent (v2)"
---

# Insert file parent (v2)

Tool `GOOGLEDRIVE_ADD_PARENT` · escritura · Carpetas.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_ADD_PARENT
label: "Insert file parent (v2)"
description: "Tool to add a parent folder for a file using Google Drive API v2."
submit: Ejecutar
result: notice
fields:
  - key: id
    label: "Id"
    type: text
    required: true
  - key: fileId
    label: "File Id"
    type: text
    required: true
  - key: supportsAllDrives
    label: "Supports All Drives"
    type: toggle
  - key: supportsTeamDrives
    label: "Supports Team Drives"
    type: toggle
  - key: enforceSingleParent
    label: "Enforce Single Parent"
    type: toggle
```
