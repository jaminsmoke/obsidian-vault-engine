---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_HIDE_DRIVE"
toolkit: "googledrive"
nombre: "Hide shared drive"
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
  - "Hide shared drive"
---

# Hide shared drive

Tool `GOOGLEDRIVE_HIDE_DRIVE` · escritura · Unidades compartidas.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_HIDE_DRIVE
label: "Hide shared drive"
description: "Tool to hide a shared drive from the default view."
submit: Ejecutar
result: notice
fields:
  - key: drive_id
    label: "Drive Id"
    type: text
    required: true
```
