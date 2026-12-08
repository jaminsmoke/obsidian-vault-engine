---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_LIST_SHARED_DRIVES"
toolkit: "googledrive"
nombre: "List shared drives"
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
estado: "completado"
verificado: true
aliases:
  - "List shared drives"
---

# List shared drives

Tool `GOOGLEDRIVE_LIST_SHARED_DRIVES` · lectura · Unidades compartidas.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"drives":[],"kind":"drive#driveList"}

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_LIST_SHARED_DRIVES
label: "List shared drives"
description: "Tool to list the user's shared drives."
submit: Ejecutar
result: notice
fields:
  - key: q
    label: "Q"
    type: text
  - key: fields
    label: "Fields"
    type: text
  - key: pageSize
    label: "Page Size"
    type: number
  - key: pageToken
    label: "Page Token"
    type: text
  - key: useDomainAdminAccess
    label: "Use Domain Admin Access"
    type: toggle
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_LIST_SHARED_DRIVES
label: "Ejecutar"
args:
  pageSize: 10
```
