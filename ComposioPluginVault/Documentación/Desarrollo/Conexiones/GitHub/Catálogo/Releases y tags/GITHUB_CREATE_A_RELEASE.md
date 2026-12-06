---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_RELEASE"
nombre: "Create a release"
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
  - "Crear una release"
---

# Crear una release

Tool `GITHUB_CREATE_A_RELEASE` · escritura · Releases y tags.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_RELEASE`
- **Familia**: Releases y tags
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: No se ejecutó durante la documentación: requiere permiso global y confirmación.

```composio
type: form
tool: GITHUB_CREATE_A_RELEASE
label: Crear una release
submit: Ejecutar
description: Crea una release para una etiqueta existente o nueva.
result: notice
fields:
- key: tag_name
  label: Etiqueta
  default: "v0.0.0"
  required: true
- key: name
  label: Nombre
  default: "v0.0.0"
- key: body
  label: Notas
  type: textarea
- key: target_commitish
  label: Rama o commit
  default: "main"
- key: draft
  label: Borrador
  type: checkbox
- key: prerelease
  label: Prerelease
  type: checkbox
- key: generate_release_notes
  label: Generar notas
  type: checkbox
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación: requiere permiso global y confirmación.
