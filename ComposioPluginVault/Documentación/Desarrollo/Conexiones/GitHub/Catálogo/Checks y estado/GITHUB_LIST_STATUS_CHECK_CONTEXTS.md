---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_STATUS_CHECK_CONTEXTS"
nombre: "Listar contextos de checks de una rama"
familia: "Checks y estado"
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
  - "Listar contextos de checks de una rama"
---

# Listar contextos de checks de una rama

Tool `GITHUB_LIST_STATUS_CHECK_CONTEXTS` · lectura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_STATUS_CHECK_CONTEXTS`
- **Familia**: Checks y estado
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Solo devuelve contextos clásicos de estado; los checks de GitHub Actions se consultan con otras tools.

Lista los contextos de estado requeridos por la protección de una rama.

> [!note] Respuesta verificada
> En `jaminsmoke/PersonalBar` con `main` devuelve `{ "contexts": [] }`: la rama no exige estados.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_LIST_STATUS_CHECK_CONTEXTS
label: Listar contextos de checks de una rama
description: Lista los contextos de estado requeridos por la protección de una rama.
submit: Listar contextos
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
  - key: branch
    label: "Rama"
    required: true
    default: "main"
```
