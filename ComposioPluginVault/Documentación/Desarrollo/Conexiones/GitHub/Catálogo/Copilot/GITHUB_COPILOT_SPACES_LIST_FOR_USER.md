---
tags:
  - composio
  - github-tool
slug: "GITHUB_COPILOT_SPACES_LIST_FOR_USER"
nombre: "Listar Spaces de un usuario"
familia: "Copilot"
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
  - "Listar Spaces de un usuario"
---

# Listar Spaces de un usuario

Tool `GITHUB_COPILOT_SPACES_LIST_FOR_USER` · lectura · Copilot.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_COPILOT_SPACES_LIST_FOR_USER`
- **Familia**: Copilot
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Solo lista Spaces de Copilot; sin suscripción que los habilite la lista llega vacía.

Lista los Copilot Spaces de una cuenta.

> [!note] Respuesta verificada
> Para `jaminsmoke` devuelve `{ "spaces": [] }`: la cuenta no tiene Spaces.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_COPILOT_SPACES_LIST_FOR_USER
label: Listar Spaces de un usuario
description: Lista los Copilot Spaces de una cuenta.
submit: Listar Spaces
result: notice
fields:
  - key: username
    label: "Usuario"
    required: true
    default: "jaminsmoke"
  - key: per_page
    label: "Resultados por página"
    type: number
    default: "30"
```
