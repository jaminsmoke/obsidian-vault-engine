---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_DELETE_CHILD"
toolkit: "googledrive"
nombre: "Delete child (v2)"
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
  - "Delete child (v2)"
---

# Delete child (v2)

Tool `GOOGLEDRIVE_DELETE_CHILD` · escritura · Carpetas.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_DELETE_CHILD
label: "Delete child (v2)"
description: "Tool to remove a child from a folder using Google Drive API v2."
submit: Ejecutar
result: notice
fields:
  - key: childId
    label: "Child Id"
    type: text
    required: true
  - key: folderId
    label: "Folder Id"
    type: text
    required: true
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
```
