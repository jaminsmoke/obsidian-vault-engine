---
tags:
  - composio
  - github-tool
slug: "GITHUB_INTERACTIONS_UPDATE_PULL_REQUEST_CREATION_CAP_FOR_ORG"
nombre: "Limitar PRs por usuario en la organización"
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
  - "Limitar PRs por usuario en la organización"
---

# Limitar PRs por usuario en la organización

Tool `GITHUB_INTERACTIONS_UPDATE_PULL_REQUEST_CREATION_CAP_FOR_ORG` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_INTERACTIONS_UPDATE_PULL_REQUEST_CREATION_CAP_FOR_ORG`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`. `enabled` activa el límite; `max_open_pull_requests` fija cuántos PRs abiertos puede tener cada usuario e `include_drafts` cuenta los borradores.

Activa o cambia el límite de pull requests abiertos por usuario en la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_INTERACTIONS_UPDATE_PULL_REQUEST_CREATION_CAP_FOR_ORG
label: Limitar PRs por usuario en la organización
description: Activa o cambia el límite de pull requests abiertos por usuario en la organización.
submit: Guardar límite
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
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
> Puede impedir que los miembros abran PRs nuevos al alcanzar el límite. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
