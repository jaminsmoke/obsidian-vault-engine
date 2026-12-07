---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_A_RELEASE_ASSET"
nombre: "Borrar un asset de release"
familia: "Releases y tags"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - form
  - actions
  - button
  - value
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Borrar un asset de release"
---

# Borrar un asset de release

Tool `GITHUB_DELETE_A_RELEASE_ASSET` · escritura · Releases y tags.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_A_RELEASE_ASSET`
- **Familia**: Releases y tags
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `asset_id` es el id numérico del asset, no el `release_id`. Es idempotente: repetir el borrado no da error. Las descargas del archivo dejan de funcionar.

Elimina un archivo adjunto de una release del repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_A_RELEASE_ASSET
label: Borrar un asset de release
description: Elimina un archivo adjunto de una release del repositorio.
submit: Borrar asset
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "obsidian-composio-tools"
  - key: asset_id
    label: "ID del asset"
    type: number
    required: true
```

> [!danger] Escritura
> Destructiva: el archivo desaparece de la release y quien lo descargue recibirá 404. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
