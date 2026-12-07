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
- **Limitaciones**: Sin verificar: La cuenta no tiene etiquetas de Drive definidas que asignar.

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

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_MODIFY_FILE_LABELS
label: "Ejecutar"
args:
  file_id: "<file_id>"
  label_modifications: [{"labelId":"<label_id>"}]
```
