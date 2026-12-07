---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_BRANCH"
nombre: "Crear una rama"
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
  - "Crear una rama"
---

# Crear una rama

Tool `GITHUB_CREATE_BRANCH` · escritura · Ramas.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_BRANCH`
- **Familia**: Ramas
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Necesita el SHA de un commit existente, no un nombre de rama; si el nombre ya existe, la llamada falla con 422.

Crea una rama nueva apuntando a un commit concreto.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_BRANCH
label: Crear una rama
description: Crea una rama nueva apuntando a un commit concreto.
submit: Crear rama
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
  - key: branch_name
    label: "Nombre de la rama"
    required: true
    default: "prueba-form"
  - key: sha
    label: "SHA del commit"
    required: true
    default: "72b41822008e4268c6d2f79254556fc4ba02c81e"
```

> [!warning] Escritura
> Publica una referencia nueva en el repositorio y dispara los workflows de `push` si los hubiera. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
