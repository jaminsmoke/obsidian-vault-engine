---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_UPDATE_TEAM_DRIVE"
toolkit: "googledrive"
nombre: "Update team drive (deprecated)"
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
  - "Update team drive (deprecated)"
---

# Update team drive (deprecated)

Tool `GOOGLEDRIVE_UPDATE_TEAM_DRIVE` · escritura · Unidades compartidas.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar: Requiere una unidad de equipo; no hay ninguna.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_UPDATE_TEAM_DRIVE
label: "Update team drive (deprecated)"
description: "Tool to update a Team Drive's metadata."
submit: Ejecutar
result: notice
fields:
  - key: teamDriveId
    label: "Team Drive Id"
    type: text
    required: true
  - key: name
    label: "Name"
    type: text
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
tool: GOOGLEDRIVE_UPDATE_TEAM_DRIVE
label: "Ejecutar"
args:
  teamDriveId: "<drive_id>"
```
