---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_LIST_TEAM_DRIVES"
toolkit: "googledrive"
nombre: "List team drives (deprecated)"
familia: "Unidades compartidas"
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
  - "List team drives (deprecated)"
---

# List team drives (deprecated)

Tool `GOOGLEDRIVE_LIST_TEAM_DRIVES` · lectura · Unidades compartidas.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"kind":"drive#teamDriveList","teamDrives":[]}

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_LIST_TEAM_DRIVES
label: "List team drives (deprecated)"
description: "Tool to list Team Drives (deprecated, use List Shared Drives instead)."
submit: Ejecutar
result: notice
fields:
  - key: q
    label: "Q"
    type: text
  - key: alt
    label: "AltEnum"
    type: select
    options:
      - json
      - media
      - proto
  - key: key
    label: "Key"
    type: text
  - key: xgafv
    label: "XgafvEnum"
    type: select
    options:
      - 1
      - 2
  - key: fields
    label: "Fields"
    type: text
  - key: callback
    label: "Callback"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_LIST_TEAM_DRIVES
label: "Ejecutar"
args:
  pageSize: 10
```
