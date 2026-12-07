---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_COPY_FILE_ADVANCED"
toolkit: "googledrive"
nombre: "Copy file with advanced options"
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
  - "Copy file with advanced options"
---

# Copy file with advanced options

Tool `GOOGLEDRIVE_COPY_FILE_ADVANCED` · escritura · Archivos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_COPY_FILE_ADVANCED
label: "Copy file with advanced options"
description: "Creates a copy of a file and applies any requested updates with patch semantics."
submit: Ejecutar
result: notice
fields:
  - key: fileId
    label: "File Id"
    type: text
    required: true
  - key: alt
    label: "ResponseFormat"
    type: select
    options:
      - json
      - media
      - proto
  - key: key
    label: "Key"
    type: text
  - key: name
    label: "Name"
    type: text
  - key: xgafv
    label: "XgafvFormat"
    type: select
    options:
      - 1
      - 2
  - key: fields
    label: "Fields"
    type: text
```
