---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_PATCH_PROPERTY"
toolkit: "googledrive"
nombre: "Patch property (v2 api)"
familia: "Propiedades"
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
  - "Patch property (v2 api)"
---

# Patch property (v2 api)

Tool `GOOGLEDRIVE_PATCH_PROPERTY` · escritura · Propiedades.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_PATCH_PROPERTY
label: "Patch property (v2 api)"
description: "Tool to update a property on a file using PATCH semantics (v2 API)."
submit: Ejecutar
result: notice
fields:
  - key: fileId
    label: "File Id"
    type: text
    required: true
  - key: propertyKey
    label: "Property Key"
    type: text
    required: true
  - key: alt
    label: "AltFormat"
    type: select
    options:
      - json
      - media
      - proto
  - key: key
    label: "Key"
    type: text
  - key: value
    label: "Value"
    type: text
  - key: xgafv
    label: "XgafvFormat"
    type: select
    options:
      - 1
      - 2
```
