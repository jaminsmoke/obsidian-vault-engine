---
tags:
  - composio
  - github-tool
slug: "GITHUB_REPOS_DISABLE_IMMUTABLE_RELEASES"
nombre: "Desactivar releases inmutables"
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
  - "Desactivar releases inmutables"
---

# Desactivar releases inmutables

Tool `GITHUB_REPOS_DISABLE_IMMUTABLE_RELEASES` · escritura · Releases y tags.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REPOS_DISABLE_IMMUTABLE_RELEASES`
- **Familia**: Releases y tags
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Quita la protección: a partir de ahí se pueden borrar o reemplazar assets de releases ya publicadas.

Desactiva las releases inmutables en un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REPOS_DISABLE_IMMUTABLE_RELEASES
label: Desactivar releases inmutables
description: Desactiva las releases inmutables en un repositorio.
submit: Desactivar inmutables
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
```

> [!danger] Escritura
> Destructiva para la garantía: elimina la protección que impide alterar releases publicadas. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
