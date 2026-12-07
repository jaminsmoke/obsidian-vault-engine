---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORY_ORGANIZATION_SECRETS"
nombre: "Listar los secretos de organización desde un repositorio"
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
  - "Listar los secretos de organización desde un repositorio"
---

# Listar los secretos de organización desde un repositorio

Tool `GITHUB_LIST_REPOSITORY_ORGANIZATION_SECRETS` · lectura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORY_ORGANIZATION_SECRETS`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: El repositorio tiene que pertenecer a la organización; en uno personal la API responde 422.

Lista los secretos de organización visibles desde un repositorio de la organización.

> [!note] Respuesta verificada
> En `SiberIA-Solutions/WebLandingPage` devuelve `{ "secrets": [], "total_count": 0 }`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_LIST_REPOSITORY_ORGANIZATION_SECRETS
label: Listar los secretos de organización desde un repositorio
description: Lista los secretos de organización visibles desde un repositorio de la organización.
submit: Listar secretos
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
