---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_LIST_CHANGES"
toolkit: "googledrive"
nombre: "List changes"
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
estado: "parcial"
aliases:
  - "List changes"
---

# List changes

Tool `GOOGLEDRIVE_LIST_CHANGES` · lectura · Cambios.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_LIST_CHANGES
label: "List changes"
description: "Lists a page of changes for a user or shared drive; without a page token, it obtains a current start token and lists subsequent changes rather than earlier activity."
submit: Ejecutar
result: notice
fields:
  - key: fields
    label: "Fields"
    type: text
  - key: spaces
    label: "Spaces"
    type: text
    default: "drive"
  - key: driveId
    label: "Drive Id"
    type: text
  - key: pageSize
    label: "Page Size"
    type: number
    default: 100
  - key: pageToken
    label: "Page Token"
    type: text
  - key: includeLabels
    label: "Include Labels"
    type: text
```
