---
tags:
  - composio
  - github-tool
slug: "GITHUB_INTERACTIONS_GET_PULL_REQUEST_BYPASS_LIST_FOR_REPO"
nombre: "Listar excepciones al límite de PRs"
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
  - "Listar excepciones al límite de PRs"
---

# Listar excepciones al límite de PRs

Tool `GITHUB_INTERACTIONS_GET_PULL_REQUEST_BYPASS_LIST_FOR_REPO` · lectura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_INTERACTIONS_GET_PULL_REQUEST_BYPASS_LIST_FOR_REPO`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Devuelve la lista vacía si nadie tiene la excepción; requiere administración del repositorio para modificarla, no para leerla.

Lista los usuarios y equipos que se saltan el límite de PRs de un repositorio.

> [!note] Respuesta verificada
> En `jaminsmoke/obsidian-composio-tools` devuelve `{ "details": [] }`: no hay excepciones configuradas.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_INTERACTIONS_GET_PULL_REQUEST_BYPASS_LIST_FOR_REPO
label: Listar excepciones al límite de PRs
description: Lista los usuarios y equipos que se saltan el límite de PRs de un repositorio.
submit: Listar excepciones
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
