---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_UPDATE_DRIVE"
toolkit: "googledrive"
nombre: "Update shared drive"
familia: "Unidades compartidas"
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
  - "Update shared drive"
---

# Update shared drive

Tool `GOOGLEDRIVE_UPDATE_DRIVE` · escritura · Unidades compartidas.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar: Requiere una unidad compartida propia; no hay ninguna.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_UPDATE_DRIVE
label: "Update shared drive"
description: "Tool to update the metadata for a shared drive."
submit: Ejecutar
result: notice
fields:
  - key: driveId
    label: "Drive Id"
    type: text
    required: true
  - key: name
    label: "Name"
    type: text
  - key: hidden
    label: "Hidden"
    type: toggle
  - key: themeId
    label: "Theme Id"
    type: text
  - key: colorRgb
    label: "Color Rgb"
    type: text
  - key: useDomainAdminAccess
    label: "Use Domain Admin Access"
    type: toggle
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_UPDATE_DRIVE
label: "Ejecutar"
args:
  driveId: "<drive_id>"
```
