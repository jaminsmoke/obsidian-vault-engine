---
tags:
  - composio
  - github-tool
slug: "GITHUB_INTERACTIONS_GET_PULL_REQUEST_CREATION_CAP_FOR_REPO"
nombre: "Límite de PRs abiertos de un repositorio"
familia: "Pull requests"
tipo: "lectura"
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
  - "Límite de PRs abiertos de un repositorio"
---

# Límite de PRs abiertos de un repositorio

Tool `GITHUB_INTERACTIONS_GET_PULL_REQUEST_CREATION_CAP_FOR_REPO` · lectura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_INTERACTIONS_GET_PULL_REQUEST_CREATION_CAP_FOR_REPO`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Solo aplica a repositorios de la cuenta o con administración; con un repositorio ajeno responde 403.

Consulta el límite de pull requests abiertos de un repositorio.

> [!note] Respuesta verificada
> En `jaminsmoke/obsidian-composio-tools` devuelve `{ "enabled": false, "include_drafts": false, "max_open_pull_requests": 1 }`: el límite está desactivado.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_INTERACTIONS_GET_PULL_REQUEST_CREATION_CAP_FOR_REPO
label: Límite de PRs abiertos de un repositorio
description: Consulta el límite de pull requests abiertos de un repositorio.
submit: Consultar límite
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
