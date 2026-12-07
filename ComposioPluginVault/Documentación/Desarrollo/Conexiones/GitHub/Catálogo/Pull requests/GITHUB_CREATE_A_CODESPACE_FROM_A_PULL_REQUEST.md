---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_CODESPACE_FROM_A_PULL_REQUEST"
nombre: "Crear un codespace desde un PR"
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
  - "Crear un codespace desde un PR"
---

# Crear un codespace desde un PR

Tool `GITHUB_CREATE_A_CODESPACE_FROM_A_PULL_REQUEST` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_CODESPACE_FROM_A_PULL_REQUEST`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y la cuenta no tiene Codespaces habilitado. Consume cuota y crea un recurso que hay que borrar después; `machine` y `display_name` son opcionales.

Crea un codespace sobre la rama de un pull request.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_CODESPACE_FROM_A_PULL_REQUEST
label: Crear un codespace desde un PR
description: Crea un codespace sobre la rama de un pull request.
submit: Crear codespace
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
  - key: display_name
    label: "Nombre visible"
  - key: machine
    label: "Máquina"
```

> [!warning] Escritura
> Crea un entorno con cuota de almacenamiento y cómputo que sigue activo hasta borrarlo. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
