---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_PULL_REQUEST_REVIEW_PROTECTION"
nombre: "Configurar la protección de revisiones"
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
  - "Configurar la protección de revisiones"
---

# Configurar la protección de revisiones

Tool `GITHUB_UPDATE_PULL_REQUEST_REVIEW_PROTECTION` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_PULL_REQUEST_REVIEW_PROTECTION`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Cambia cuántas aprobaciones hacen falta y si se descartan las revisiones obsoletas o se exige revisión del code owner; los campos no enviados quedan sin definir.

Ajusta las revisiones exigidas por la protección de una rama.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_PULL_REQUEST_REVIEW_PROTECTION
label: Configurar la protección de revisiones
description: Ajusta las revisiones exigidas por la protección de una rama.
submit: Guardar protección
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
  - key: required_approving_review_count
    label: "Aprobaciones"
    type: number
    required: true
    default: 1
  - key: dismiss_stale_reviews
    label: "Descartar revisiones obsoletas"
    type: checkbox
    default: "true"
  - key: require_code_owner_reviews
    label: "Exigir code owner"
    type: checkbox
    default: "false"
```

> [!warning] Escritura
> Endurece o relaja el requisito de revisión de la rama. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
