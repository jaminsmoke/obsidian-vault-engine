---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_CREATE_DRIVE"
toolkit: "googledrive"
nombre: "Create shared drive"
familia: "Unidades compartidas"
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
  - "Create shared drive"
---

# Create shared drive

Tool `GOOGLEDRIVE_CREATE_DRIVE` · escritura · Unidades compartidas.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar: La cuenta es personal y Google no permite crear unidades compartidas (403).

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_CREATE_DRIVE
label: "Create shared drive"
description: "Creates a Google shared drive for collaboration or storage."
submit: Ejecutar
result: notice
fields:
  - key: name
    label: "Name"
    type: text
    required: true
  - key: hidden
    label: "Hidden"
    type: toggle
    default: false
  - key: themeId
    label: "Theme Id"
    type: text
  - key: colorRgb
    label: "Color Rgb"
    type: text
  - key: requestId
    label: "Request Id"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_CREATE_DRIVE
label: "Ejecutar"
args:
  name: "Prueba Composio — Drive compartido"
```
