---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_UNHIDE_DRIVE"
toolkit: "googledrive"
nombre: "Unhide shared drive"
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
  - "Unhide shared drive"
---

# Unhide shared drive

Tool `GOOGLEDRIVE_UNHIDE_DRIVE` · escritura · Unidades compartidas.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_UNHIDE_DRIVE
label: "Unhide shared drive"
description: "Tool to unhide a shared drive."
submit: Ejecutar
result: notice
fields:
  - key: driveId
    label: "Drive Id"
    type: text
    required: true
```
