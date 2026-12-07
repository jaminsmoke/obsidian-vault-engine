---
tags:
  - composio
  - github-tool
slug: "GITHUB_SYNC_FORK_BRANCH_WITH_UPSTREAM"
nombre: "Sincronizar una rama de fork"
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
  - "Sincronizar una rama de fork"
---

# Sincronizar una rama de fork

Tool `GITHUB_SYNC_FORK_BRANCH_WITH_UPSTREAM` · escritura · Ramas.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SYNC_FORK_BRANCH_WITH_UPSTREAM`
- **Familia**: Ramas
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Solo funciona si el repositorio es un fork, la rama existe, hay upstream configurado y el merge no tiene conflictos; el resultado puede quedar en cola.

Actualiza una rama del fork con los cambios del repositorio original.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SYNC_FORK_BRANCH_WITH_UPSTREAM
label: Sincronizar una rama de fork
description: Actualiza una rama del fork con los cambios del repositorio original.
submit: Sincronizar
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
```

> [!warning] Escritura
> Reescribe la rama del fork con el estado del upstream y puede requerir resolver conflictos. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
