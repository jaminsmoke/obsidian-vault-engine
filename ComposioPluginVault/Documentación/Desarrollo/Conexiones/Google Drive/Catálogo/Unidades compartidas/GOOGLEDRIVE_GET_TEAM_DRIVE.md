---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_GET_TEAM_DRIVE"
toolkit: "googledrive"
nombre: "Get team drive (deprecated)"
familia: "Unidades compartidas"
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
  - "Get team drive (deprecated)"
---

# Get team drive (deprecated)

Tool `GOOGLEDRIVE_GET_TEAM_DRIVE` · lectura · Unidades compartidas.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar: Sin unidades de equipo en la cuenta no hay id que consultar.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_GET_TEAM_DRIVE
label: "Get team drive (deprecated)"
description: "Tool to get metadata about a Team Drive by ID."
submit: Ejecutar
result: notice
fields:
  - key: teamDriveId
    label: "Team Drive Id"
    type: text
    required: true
  - key: useDomainAdminAccess
    label: "Use Domain Admin Access"
    type: toggle
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_GET_TEAM_DRIVE
label: "Ejecutar"
args:
  teamDriveId: "<drive_id>"
```
