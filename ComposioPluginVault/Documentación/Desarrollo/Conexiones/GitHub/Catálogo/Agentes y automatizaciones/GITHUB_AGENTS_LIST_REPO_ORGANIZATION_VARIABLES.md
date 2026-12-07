---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENTS_LIST_REPO_ORGANIZATION_VARIABLES"
nombre: "Listar las variables de organización de un repositorio"
familia: "Agentes y automatizaciones"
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
  - "Listar las variables de organización de un repositorio"
---

# Listar las variables de organización de un repositorio

Tool `GITHUB_AGENTS_LIST_REPO_ORGANIZATION_VARIABLES` · lectura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENTS_LIST_REPO_ORGANIZATION_VARIABLES`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Igual que su pareja de secretos: el repositorio debe ser de una organización; en uno personal responde 422.

Lista las variables de organización visibles desde un repositorio del que forma parte.

> [!note] Respuesta verificada
> En `SiberIA-Solutions/WebLandingPage` devuelve `{ "total_count": 0, "variables": [] }`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_AGENTS_LIST_REPO_ORGANIZATION_VARIABLES
label: Listar las variables de organización de un repositorio
description: Lista las variables de organización visibles desde un repositorio del que forma parte.
submit: Listar variables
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
