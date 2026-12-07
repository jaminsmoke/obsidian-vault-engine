---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_COMMIT_SIGNATURE_PROTECTION"
nombre: "Firma obligatoria de commits"
familia: "Commits y git"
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
  - "Firma obligatoria de commits"
---

# Firma obligatoria de commits

Tool `GITHUB_GET_COMMIT_SIGNATURE_PROTECTION` · lectura · Commits y git.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_COMMIT_SIGNATURE_PROTECTION`
- **Familia**: Commits y git
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura; la rama debe tener protección de rama configurada
- **Limitaciones**: Necesita protección clásica de rama; con `enabled: false` la rama existe y está protegida, pero no exige firma.

Indica si una rama protegida exige commits firmados.

> [!note] Respuesta verificada
> En una rama `main` protegida sin firma obligatoria devuelve `{ "enabled": false }`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_GET_COMMIT_SIGNATURE_PROTECTION
label: Firma obligatoria de commits
description: Indica si una rama protegida exige commits firmados.
submit: Ver firma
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
