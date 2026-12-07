---
tags:
  - composio
  - github-tool
slug: "GITHUB_COMMIT_MULTIPLE_FILES"
nombre: "Confirmar varios archivos a la vez"
familia: "Commits y git"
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
  - "Confirmar varios archivos a la vez"
---

# Confirmar varios archivos a la vez

Tool `GITHUB_COMMIT_MULTIPLE_FILES` · escritura · Commits y git.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_COMMIT_MULTIPLE_FILES`
- **Familia**: Commits y git
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `upserts`, `deletes`, `author` y `base_branch` van en `args` porque son objetos o listas; `force: true` reescribe la rama y puede perder commits ajenos. Reintenta hasta `max_retries` veces.

Crea, actualiza o borra varios archivos en un solo commit sobre una rama.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_COMMIT_MULTIPLE_FILES
label: Confirmar varios archivos a la vez
description: Crea, actualiza o borra varios archivos en un solo commit sobre una rama.
submit: Crear commit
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
  - key: message
    label: "Mensaje"
    type: textarea
    required: true
args:
  force: false
  upserts:
    - path: docs/ejemplo.md
      content: "# Ejemplo"
```

> [!danger] Escritura
> Destructiva: escribe varios archivos en la rama y con `force` reescribe su historia. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
