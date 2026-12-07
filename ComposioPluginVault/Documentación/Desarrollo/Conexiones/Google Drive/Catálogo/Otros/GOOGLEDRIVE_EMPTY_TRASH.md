---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_EMPTY_TRASH"
toolkit: "googledrive"
nombre: "Empty trash"
familia: "Otros"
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
  - "Empty trash"
---

# Empty trash

Tool `GOOGLEDRIVE_EMPTY_TRASH` · escritura · Otros.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar: Vaciaría la papelera real de la cuenta; no se ejecuta en una verificación.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_EMPTY_TRASH
label: "Empty trash"
description: "Tool to permanently and irreversibly delete ALL trashed files in the user's Google Drive or a specified shared drive."
submit: Ejecutar
result: notice
fields:
  - key: driveId
    label: "Drive Id"
    type: text
  - key: enforceSingleParent
    label: "Enforce Single Parent"
    type: toggle
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_EMPTY_TRASH
label: "Ejecutar"
args:

```
