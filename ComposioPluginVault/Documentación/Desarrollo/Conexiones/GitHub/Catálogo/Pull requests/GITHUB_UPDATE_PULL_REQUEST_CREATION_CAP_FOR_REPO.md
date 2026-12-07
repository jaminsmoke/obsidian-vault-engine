---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_PULL_REQUEST_CREATION_CAP_FOR_REPO"
nombre: "Limitar PRs por usuario en el repositorio"
familia: "Pull requests"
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
  - "Limitar PRs por usuario en el repositorio"
---

# Limitar PRs por usuario en el repositorio

Tool `GITHUB_UPDATE_PULL_REQUEST_CREATION_CAP_FOR_REPO` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_PULL_REQUEST_CREATION_CAP_FOR_REPO`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Misma mecánica que la variante de organización, pero solo para este repositorio; `include_drafts` decide si los borradores cuentan.

Activa o cambia el límite de pull requests abiertos por usuario en un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_PULL_REQUEST_CREATION_CAP_FOR_REPO
label: Limitar PRs por usuario en el repositorio
description: Activa o cambia el límite de pull requests abiertos por usuario en un repositorio.
submit: Guardar límite
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "PersonalBar"
  - key: enabled
    label: "Activar límite"
    type: checkbox
    required: true
    default: "false"
  - key: max_open_pull_requests
    label: "Máximo de PRs"
    type: number
  - key: include_drafts
    label: "Contar borradores"
    type: checkbox
    default: "false"
```

> [!warning] Escritura
> Restringe cuántos PRs puede tener abiertos cada persona en el repositorio. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
