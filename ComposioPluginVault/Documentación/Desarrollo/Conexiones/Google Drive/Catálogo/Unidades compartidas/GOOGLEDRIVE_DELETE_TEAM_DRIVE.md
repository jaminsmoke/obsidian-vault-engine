---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_DELETE_TEAM_DRIVE"
toolkit: "googledrive"
nombre: "Delete team drive (deprecated)"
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
  - "Delete team drive (deprecated)"
---

# Delete team drive (deprecated)

Tool `GOOGLEDRIVE_DELETE_TEAM_DRIVE` · escritura · Unidades compartidas.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar: Requiere una unidad de equipo; no hay ninguna.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_DELETE_TEAM_DRIVE
label: "Delete team drive (deprecated)"
description: "Tool to permanently delete a Team Drive."
submit: Ejecutar
result: notice
fields:
  - key: teamDriveId
    label: "Team Drive Id"
    type: text
    required: true
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_DELETE_TEAM_DRIVE
label: "Ejecutar"
args:
  teamDriveId: "<drive_id>"
```
