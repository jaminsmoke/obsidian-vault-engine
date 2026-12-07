---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_A_PULL_REQUEST_BRANCH"
nombre: "Actualizar la rama de un PR"
familia: "Pull requests"
tipo: "escritura"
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
  - "Actualizar la rama de un PR"
---

# Actualizar la rama de un PR

Tool `GITHUB_UPDATE_A_PULL_REQUEST_BRANCH` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_A_PULL_REQUEST_BRANCH`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Trae la rama base al PR (equivalente a «Update branch»); `expected_head_sha` evita pisar cambios si la rama se movió entre medias.

Actualiza la rama de un pull request con los últimos cambios de su base.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_A_PULL_REQUEST_BRANCH
label: Actualizar la rama de un PR
description: Actualiza la rama de un pull request con los últimos cambios de su base.
submit: Actualizar rama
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
  - key: pull_number
    label: "Número de PR"
    type: number
    required: true
    default: 1
  - key: expected_head_sha
    label: "SHA esperado del head"
```

> [!warning] Escritura
> Añade un merge de la base en la rama del PR y relanza los checks. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
