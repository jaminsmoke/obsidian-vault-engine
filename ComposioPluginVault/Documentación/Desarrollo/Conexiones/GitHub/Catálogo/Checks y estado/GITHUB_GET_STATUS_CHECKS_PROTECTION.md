---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_STATUS_CHECKS_PROTECTION"
nombre: "Checks obligatorios de una rama"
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
  - "Checks obligatorios de una rama"
---

# Checks obligatorios de una rama

Tool `GITHUB_GET_STATUS_CHECKS_PROTECTION` · lectura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_STATUS_CHECKS_PROTECTION`
- **Familia**: Checks y estado
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura; la rama debe tener protección de rama configurada
- **Limitaciones**: Solo lectura de la protección clásica; los checks de una GitHub App aparecen con su `app_id`, y los contextos clásicos con `app_id: null`.

Devuelve los checks de estado que la protección de una rama exige antes de fusionar.

> [!note] Respuesta verificada
> En una rama `main` con el contexto `ci/test` devuelve `contexts: ["ci/test"]`, `checks: [{ "app_id": null, "context": "ci/test" }]` y `strict: true`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_GET_STATUS_CHECKS_PROTECTION
label: Checks obligatorios de una rama
description: Devuelve los checks de estado que la protección de una rama exige antes de fusionar.
submit: Ver checks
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
