---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_CREATE_PERMISSIONS_BATCH"
toolkit: "googledrive"
nombre: "Create permissions batch"
familia: "Permisos"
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
  - "Create permissions batch"
---

# Create permissions batch

Tool `GOOGLEDRIVE_CREATE_PERMISSIONS_BATCH` · escritura · Permisos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_CREATE_PERMISSIONS_BATCH
label: "Create permissions batch"
description: "Creates multiple permissions for files or shared drives in a single batch request."
submit: Ejecutar
result: notice
fields:
```
