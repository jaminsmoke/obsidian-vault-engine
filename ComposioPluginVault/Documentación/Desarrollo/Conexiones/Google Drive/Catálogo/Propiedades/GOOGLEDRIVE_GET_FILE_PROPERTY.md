---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_GET_FILE_PROPERTY"
toolkit: "googledrive"
nombre: "Get property (v2)"
familia: "Propiedades"
tipo: "lectura"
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
  - "Get property (v2)"
---

# Get property (v2)

Tool `GOOGLEDRIVE_GET_FILE_PROPERTY` · lectura · Propiedades.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_GET_FILE_PROPERTY
label: "Get property (v2)"
description: "Tool to get a property by its key using Google Drive API v2."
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
  - key: visibility
    label: "Visibility"
    type: text
```
