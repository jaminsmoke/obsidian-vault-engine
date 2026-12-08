---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_GET_CHANGES_START_PAGE_TOKEN"
toolkit: "googledrive"
nombre: "Get changes start page token"
familia: "Cambios"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
  - list
  - table
bloque_incompatible:
  - chart
  - timeline
estado: "completado"
verificado: true
aliases:
  - "Get changes start page token"
---

# Get changes start page token

Tool `GOOGLEDRIVE_GET_CHANGES_START_PAGE_TOKEN` · lectura · Cambios.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com","kind":"drive#startPageToken","link_label":"View Google Drive","startPageToken":"903"}

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_GET_CHANGES_START_PAGE_TOKEN
label: "Get changes start page token"
description: "Tool to get the starting pageToken for listing future changes in Google Drive."
submit: Ejecutar
result: notice
fields:
  - key: driveId
    label: "Drive Id"
    type: text
  - key: teamDriveId
    label: "Team Drive Id"
    type: text
  - key: supportsAllDrives
    label: "Supports All Drives"
    type: toggle
    default: false
  - key: supportsTeamDrives
    label: "Supports Team Drives"
    type: toggle
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_GET_CHANGES_START_PAGE_TOKEN
label: "Ejecutar"
args:

```
