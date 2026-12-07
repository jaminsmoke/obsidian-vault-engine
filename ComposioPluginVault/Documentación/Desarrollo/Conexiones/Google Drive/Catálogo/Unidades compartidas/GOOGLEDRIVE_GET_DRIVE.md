---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_GET_DRIVE"
toolkit: "googledrive"
nombre: "Get shared drive"
familia: "Unidades compartidas"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
  - list
  - table
bloque_incompatible:
  - chart
  - timeline
estado: "parcial"
aliases:
  - "Get shared drive"
---

# Get shared drive

Tool `GOOGLEDRIVE_GET_DRIVE` · lectura · Unidades compartidas.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_GET_DRIVE
label: "Get shared drive"
description: "Tool to get a shared drive by ID."
submit: Ejecutar
result: notice
fields:
  - key: drive_id
    label: "Drive Id"
    type: text
    required: true
  - key: use_domain_admin_access
    label: "Use Domain Admin Access"
    type: toggle
```
