---
tags:
  - composio
  - github-tool
slug: "GITHUB_REPOS_ENABLE_IMMUTABLE_RELEASES"
nombre: "Activar releases inmutables"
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
  - "Activar releases inmutables"
---

# Activar releases inmutables

Tool `GITHUB_REPOS_ENABLE_IMMUTABLE_RELEASES` · escritura · Releases y tags.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REPOS_ENABLE_IMMUTABLE_RELEASES`
- **Familia**: Releases y tags
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Exige administración del repositorio y, una vez activo, los assets y tags de una release publicada ya no se pueden cambiar ni borrar.

Activa las releases inmutables en un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REPOS_ENABLE_IMMUTABLE_RELEASES
label: Activar releases inmutables
description: Activa las releases inmutables en un repositorio.
submit: Activar inmutables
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

> [!warning] Escritura
> Bloquea a futuro la edición de assets y tags de las releases publicadas. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
