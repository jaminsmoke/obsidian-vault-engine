---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_CREATE_FOLDER"
toolkit: "googledrive"
nombre: "Create a folder"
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
  - "Create a folder"
---

# Create a folder

Tool `GOOGLEDRIVE_CREATE_FOLDER` · escritura · Carpetas.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_CREATE_FOLDER
label: "Create a folder"
description: "Creates a Google Drive folder, optionally inside an existing parent specified by ID or exact name."
submit: Ejecutar
result: notice
fields:
  - key: name
    label: "Name"
    type: text
    required: true
  - key: parent_id
    label: "Parent Id"
    type: text
```
