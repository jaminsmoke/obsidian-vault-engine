---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_CREATE_TEAM_DRIVE"
toolkit: "googledrive"
nombre: "Create team drive (deprecated)"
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
  - "Create team drive (deprecated)"
---

# Create team drive (deprecated)

Tool `GOOGLEDRIVE_CREATE_TEAM_DRIVE` · escritura · Unidades compartidas.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_CREATE_TEAM_DRIVE
label: "Create team drive (deprecated)"
description: "Tool to create a Team Drive."
submit: Ejecutar
result: notice
fields:
  - key: name
    label: "Name"
    type: text
    required: true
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
