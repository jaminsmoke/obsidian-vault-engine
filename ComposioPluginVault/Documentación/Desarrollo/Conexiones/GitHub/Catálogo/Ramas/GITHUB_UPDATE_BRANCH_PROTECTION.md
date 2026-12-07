---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_BRANCH_PROTECTION"
nombre: "Actualizar la protección de una rama"
familia: "Ramas"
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
  - "Actualizar la protección de una rama"
---

# Actualizar la protección de una rama

Tool `GITHUB_UPDATE_BRANCH_PROTECTION` · escritura · Ramas.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_BRANCH_PROTECTION`
- **Familia**: Ramas
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Los campos que no se envían **se desactivan**: la tool reemplaza la configuración completa. Los checks, revisiones y restricciones anidadas van en `args` con doble guion bajo (`required__status__checks__strict`), y la rama no admite comodines.

Define las reglas de protección de una rama concreta del repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_BRANCH_PROTECTION
label: Actualizar la protección de una rama
description: Define las reglas de protección de una rama concreta del repositorio.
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
  - key: enforce_admins
    label: "Aplicar a administradores"
    type: checkbox
    default: "false"
  - key: required_linear_history
    label: "Historial lineal"
    type: checkbox
    default: "false"
  - key: allow_force_pushes
    label: "Permitir force push"
    type: checkbox
    default: "false"
  - key: allow_deletions
    label: "Permitir borrado"
    type: checkbox
    default: "false"
args:
  required__status__checks__strict: true
  required__pull_request__reviews__approving__review__count: 1
```

> [!warning] Escritura
> Reemplaza las reglas existentes: lo que no se envíe queda desactivado, incluida la revisión obligatoria. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
