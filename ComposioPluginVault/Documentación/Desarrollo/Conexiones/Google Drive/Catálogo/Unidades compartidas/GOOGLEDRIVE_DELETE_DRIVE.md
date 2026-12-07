---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_DELETE_DRIVE"
toolkit: "googledrive"
nombre: "Delete shared drive"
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
  - "Delete shared drive"
---

# Delete shared drive

Tool `GOOGLEDRIVE_DELETE_DRIVE` · escritura · Unidades compartidas.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_DELETE_DRIVE
label: "Delete shared drive"
description: "Tool to permanently delete a shared drive."
submit: Ejecutar
result: notice
fields:
  - key: driveId
    label: "Drive Id"
    type: text
    required: true
  - key: allowItemDeletion
    label: "Allow Item Deletion"
    type: toggle
  - key: useDomainAdminAccess
    label: "Use Domain Admin Access"
    type: toggle
```
