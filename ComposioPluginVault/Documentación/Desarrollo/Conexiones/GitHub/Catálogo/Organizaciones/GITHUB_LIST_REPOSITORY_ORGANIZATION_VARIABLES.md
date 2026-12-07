---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORY_ORGANIZATION_VARIABLES"
nombre: "Listar las variables de organización desde un repositorio"
familia: "Organizaciones"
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
  - "Listar las variables de organización desde un repositorio"
---

# Listar las variables de organización desde un repositorio

Tool `GITHUB_LIST_REPOSITORY_ORGANIZATION_VARIABLES` · lectura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORY_ORGANIZATION_VARIABLES`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Igual que los secretos: repositorio de organización o 422.

Lista las variables de organización visibles desde un repositorio de la organización.

> [!note] Respuesta verificada
> En `SiberIA-Solutions/WebLandingPage` devuelve `{ "total_count": 0, "variables": [] }`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_LIST_REPOSITORY_ORGANIZATION_VARIABLES
label: Listar las variables de organización desde un repositorio
description: Lista las variables de organización visibles desde un repositorio de la organización.
submit: Listar variables
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "SiberIA-Solutions"
  - key: repo
    label: "Repositorio"
    required: true
    default: "WebLandingPage"

```
