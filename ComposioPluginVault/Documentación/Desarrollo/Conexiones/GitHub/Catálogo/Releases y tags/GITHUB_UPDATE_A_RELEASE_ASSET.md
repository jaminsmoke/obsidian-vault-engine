---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_A_RELEASE_ASSET"
nombre: "Editar un asset de release"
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
  - "Editar un asset de release"
---

# Editar un asset de release

Tool `GITHUB_UPDATE_A_RELEASE_ASSET` · escritura · Releases y tags.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_A_RELEASE_ASSET`
- **Familia**: Releases y tags
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Cambia nombre, etiqueta o estado del asset, no su contenido; `state` solo acepta `uploaded`. Hace falta al menos un campo además de los ids.

Cambia el nombre, la etiqueta o el estado de un asset de release.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_A_RELEASE_ASSET
label: Editar un asset de release
description: Cambia el nombre, la etiqueta o el estado de un asset de release.
submit: Guardar asset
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
  - key: name
    label: "Nombre"
  - key: label
    label: "Etiqueta"
  - key: state
    label: "Estado"
    default: "uploaded"
```

> [!warning] Escritura
> Cambiar el nombre del asset rompe los enlaces de descarga que lo usen. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
