---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_LIST_LABEL_DEFINITIONS"
toolkit: "googledrive"
nombre: "List label definitions"
familia: "Otros"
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
  - "List label definitions"
---

# List label definitions

Tool `GOOGLEDRIVE_LIST_LABEL_DEFINITIONS` · lectura · Otros.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar: La cuenta no tiene el scope `drive.labels.readonly`; Google devuelve permiso denegado.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_LIST_LABEL_DEFINITIONS
label: "List label definitions"
description: "Lists available Google Drive labels, returning each label's ID and display name without requiring a file ID."
submit: Ejecutar
result: notice
fields:
  - key: customer
    label: "Customer"
    type: text
  - key: page_size
    label: "Page Size"
    type: number
    default: 10
  - key: page_token
    label: "Page Token"
    type: text
  - key: minimum_role
    label: "Minimum Role"
    type: select
    options:
      - LABEL_ROLE_UNSPECIFIED
      - READER
      - APPLIER
      - ORGANIZER
      - EDITOR
  - key: language_code
    label: "Language Code"
    type: text
  - key: published_only
    label: "Published Only"
    type: toggle
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_LIST_LABEL_DEFINITIONS
label: "Ejecutar"
args:

```
