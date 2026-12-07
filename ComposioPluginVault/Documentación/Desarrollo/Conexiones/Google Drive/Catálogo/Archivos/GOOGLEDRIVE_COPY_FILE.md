---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_COPY_FILE"
toolkit: "googledrive"
nombre: "Copy file (deprecated)"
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
  - "Copy file (deprecated)"
---

# Copy file (deprecated)

Tool `GOOGLEDRIVE_COPY_FILE` · escritura · Archivos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_COPY_FILE
label: "Copy file (deprecated)"
description: "DEPRECATED: Use GOOGLEDRIVE_COPY_FILE_ADVANCED instead."
submit: Ejecutar
result: notice
fields:
  - key: file_id
    label: "File Id"
    type: text
    required: true
  - key: new_title
    label: "New Title"
    type: text
```
