---
tags:
  - composio
  - github-tool
slug: "GITHUB_MERGE_A_BRANCH"
nombre: "Fusionar una rama"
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
  - "Fusionar una rama"
---

# Fusionar una rama

Tool `GITHUB_MERGE_A_BRANCH` · escritura · Ramas.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_MERGE_A_BRANCH`
- **Familia**: Ramas
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Escribe historia en la rama base y falla si hay conflictos; `head` puede ser una rama o un SHA. No sustituye a un PR: no pide revisión ni pasa checks.

Fusiona una rama o commit dentro de la rama base indicada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_MERGE_A_BRANCH
label: Fusionar una rama
description: Fusiona una rama o commit dentro de la rama base indicada.
submit: Fusionar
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
  - key: base
    label: "Rama destino"
    required: true
    default: "main"
  - key: head
    label: "Rama origen"
    required: true
    default: "prueba-form"
  - key: commit_message
    label: "Mensaje del merge"
```

> [!warning] Escritura
> Añade commits a la rama destino sin revisión ni checks de PR. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
