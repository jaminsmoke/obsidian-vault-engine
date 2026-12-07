---
tags:
  - composio
  - github-tool
slug: "GITHUB_CHECK_TEAM_PERMISSIONS_FOR_A_REPOSITORY"
nombre: "Comprobar los permisos de un equipo en un repositorio"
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
  - "Comprobar los permisos de un equipo en un repositorio"
---

# Comprobar los permisos de un equipo en un repositorio

Tool `GITHUB_CHECK_TEAM_PERMISSIONS_FOR_A_REPOSITORY` · lectura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CHECK_TEAM_PERMISSIONS_FOR_A_REPOSITORY`
- **Familia**: Checks y estado
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Si el equipo no tiene acceso al repositorio responde 404 con un mensaje explícito; con acceso devuelve `{}`.

Comprueba si el equipo tiene permisos sobre el repositorio indicado.

> [!note] Respuesta verificada
> Con el equipo `core` y acceso de lectura a `WebLandingPage` devuelve `{}` sin error.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CHECK_TEAM_PERMISSIONS_FOR_A_REPOSITORY
label: Comprobar los permisos de un equipo en un repositorio
description: Comprueba si el equipo tiene permisos sobre el repositorio indicado.
submit: Comprobar
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: team_slug
    label: "Equipo"
    required: true
    default: "core"
  - key: owner
    label: "Propietario"
    required: true
    default: "SiberIA-Solutions"
  - key: repo
    label: "Repositorio"
    required: true
    default: "WebLandingPage"

```
