---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENTS_LIST_REPO_ORGANIZATION_SECRETS"
nombre: "Listar los secretos de organización de un repositorio"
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
  - "Listar los secretos de organización de un repositorio"
---

# Listar los secretos de organización de un repositorio

Tool `GITHUB_AGENTS_LIST_REPO_ORGANIZATION_SECRETS` · lectura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENTS_LIST_REPO_ORGANIZATION_SECRETS`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: El repositorio tiene que pertenecer a una organización y la cuenta tiene que ver sus secretos. En un repositorio personal la API responde 422.

Lista los secretos de organización visibles desde un repositorio del que forma parte.

> [!note] Respuesta verificada
> En `SiberIA-Solutions/WebLandingPage` devuelve `{ "secrets": [], "total_count": 0 }`: la organización no tiene secretos.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_AGENTS_LIST_REPO_ORGANIZATION_SECRETS
label: Listar los secretos de organización de un repositorio
description: Lista los secretos de organización visibles desde un repositorio del que forma parte.
submit: Listar secretos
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
