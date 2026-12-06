---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_A_RELEASE"
nombre: "Delete a release"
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
  - "Borrar una release"
---

# Borrar una release

Tool `GITHUB_DELETE_A_RELEASE` · escritura · Releases y tags.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_A_RELEASE`
- **Familia**: Releases y tags
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Operación destructiva. Revisa los argumentos y usa un repositorio de prueba. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_DELETE_A_RELEASE
label: Borrar una release
submit: Ejecutar
description: Borra una release sin borrar el tag.
result: notice
fields:
- key: release_id
  label: ID de la release
  type: number
  default: 1
  required: true
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. Operación destructiva. Revisa los argumentos y usa un repositorio de prueba. No se ejecutó durante la documentación.
