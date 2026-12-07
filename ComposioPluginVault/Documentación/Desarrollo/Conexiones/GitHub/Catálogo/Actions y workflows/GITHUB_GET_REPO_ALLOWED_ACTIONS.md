---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_REPO_ALLOWED_ACTIONS"
nombre: "Ver las acciones permitidas en un repositorio"
familia: "Actions y workflows"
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
  - "Ver las acciones permitidas en un repositorio"
---

# Ver las acciones permitidas en un repositorio

Tool `GITHUB_GET_REPO_ALLOWED_ACTIONS` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_REPO_ALLOWED_ACTIONS`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Si el repositorio permite todas las acciones, GitHub responde 409 «All actions and workflows are allowed» y la tool lo muestra como error. Con el repositorio limitado a acciones seleccionadas devuelve 200 con la configuración.

Devuelve qué acciones de GitHub están permitidas en el repositorio.

> [!note] Respuesta verificada
> En un repositorio con `allowed_actions: selected` devuelve `{ "github_owned_allowed": true, "patterns_allowed": [], "verified_allowed": false }`. En uno que lo permite todo responde 409 con el mensaje de que todas están permitidas.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_GET_REPO_ALLOWED_ACTIONS
label: Ver las acciones permitidas
description: Devuelve qué acciones están permitidas en el repositorio.
submit: Ver
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "SiberIA-Solutions"
  - key: repo
    label: "Repositorio"
    required: true
    default: "composio-temp"
```
