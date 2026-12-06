---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_A_RELEASE"
nombre: "Update a release"
familia: "Releases y tags"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Actualizar una release"
---

# Actualizar una release

Tool `GITHUB_UPDATE_A_RELEASE` · escritura · Releases y tags.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_A_RELEASE`
- **Familia**: Releases y tags
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: No se ejecutó durante la documentación: requiere permiso global y confirmación.

```composio
type: form
tool: GITHUB_UPDATE_A_RELEASE
label: Actualizar una release
submit: Ejecutar
description: Cambia nombre, notas, tag o estado de una release.
result: notice
fields:
- key: release_id
  label: ID de la release
  type: number
  default: 1
  required: true
- key: tag_name
  label: Etiqueta
- key: name
  label: Nombre
- key: body
  label: Notas
  type: textarea
- key: draft
  label: Borrador
  type: checkbox
- key: prerelease
  label: Prerelease
  type: checkbox
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación: requiere permiso global y confirmación.
