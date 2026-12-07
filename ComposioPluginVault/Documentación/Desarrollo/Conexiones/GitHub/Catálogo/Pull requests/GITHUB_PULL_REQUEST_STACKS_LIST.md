---
tags:
  - composio
  - github-tool
slug: "GITHUB_PULL_REQUEST_STACKS_LIST"
nombre: "Listar pilas de pull requests"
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
  - "Listar pilas de pull requests"
---

# Listar pilas de pull requests

Tool `GITHUB_PULL_REQUEST_STACKS_LIST` · lectura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_PULL_REQUEST_STACKS_LIST`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: La API de pilas es reciente: devuelve la lista vacía mientras el repositorio no tenga pilas creadas.

Lista las pilas de pull requests de un repositorio.

> [!note] Respuesta verificada
> En `jaminsmoke/obsidian-composio-tools` devuelve `{ "details": [] }`: el repositorio no tiene pilas de PRs.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_PULL_REQUEST_STACKS_LIST
label: Listar pilas de pull requests
description: Lista las pilas de pull requests de un repositorio.
submit: Listar pilas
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
  - key: per_page
    label: "Resultados por página"
    type: number
    default: 30
```
