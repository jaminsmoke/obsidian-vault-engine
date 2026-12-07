---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_PULL_REQUEST_REVIEW_PROTECTION"
nombre: "Protección de reviews de una rama"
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
  - "Protección de reviews de una rama"
---

# Protección de reviews de una rama

Tool `GITHUB_GET_PULL_REQUEST_REVIEW_PROTECTION` · lectura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_PULL_REQUEST_REVIEW_PROTECTION`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura; la rama debe tener protección de rama configurada
- **Limitaciones**: Requiere protección clásica de rama, no rulesets, y administración del repositorio para configurarla. La respuesta no incluye los revisores concretos, solo la política.

Devuelve la configuración de revisiones obligatorias de una rama protegida.

> [!note] Respuesta verificada
> En una rama `main` con un revisor obligatorio devuelve `required_approving_review_count: 1`, `dismiss_stale_reviews: true` y `require_last_push_approval: false`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_GET_PULL_REQUEST_REVIEW_PROTECTION
label: Protección de reviews de una rama
description: Devuelve la configuración de revisiones obligatorias de una rama protegida.
submit: Ver protección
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
  - key: branch
    label: "Rama"
    required: true
    default: "main"
```
