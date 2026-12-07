---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_MODIFY_FILE_LABELS"
toolkit: "googledrive"
nombre: "Modify file labels"
familia: "Archivos"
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
  - "Modify file labels"
---

# Modify file labels

Tool `GOOGLEDRIVE_MODIFY_FILE_LABELS` · escritura · Archivos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_MODIFY_FILE_LABELS
label: "Modify file labels"
description: "Modifies the set of labels applied to a file."
submit: Ejecutar
result: notice
fields:
  - key: file_id
    label: "File Id"
    type: text
    required: true
  - key: kind
    label: "Kind"
    type: text
    default: "drive#modifyLabelsRequest"
```
