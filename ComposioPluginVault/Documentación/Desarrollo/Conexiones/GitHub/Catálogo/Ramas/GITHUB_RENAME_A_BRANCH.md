---
tags:
  - composio
  - github-tool
slug: "GITHUB_RENAME_A_BRANCH"
nombre: "Renombrar una rama"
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
  - "Renombrar una rama"
---

# Renombrar una rama

Tool `GITHUB_RENAME_A_BRANCH` · escritura · Ramas.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_RENAME_A_BRANCH`
- **Familia**: Ramas
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. El nombre nuevo debe ser único y sin comodines. Los PRs abiertos contra la rama y los enlaces que la usen dejan de resolver; GitHub actualiza la base de los PRs, pero no las URLs.

Cambia el nombre de una rama existente del repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_RENAME_A_BRANCH
label: Renombrar una rama
description: Cambia el nombre de una rama existente del repositorio.
submit: Renombrar rama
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
    label: "Rama actual"
    required: true
    default: "prueba-form"
  - key: new_name
    label: "Nombre nuevo"
    required: true
    default: "prueba-form-2"
```

> [!danger] Escritura
> Destructiva para la configuración: rompe enlaces, ramas base y protecciones que apunten al nombre anterior. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
