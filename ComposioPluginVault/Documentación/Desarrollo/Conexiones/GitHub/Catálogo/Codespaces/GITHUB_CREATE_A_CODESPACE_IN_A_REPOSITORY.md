---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_CODESPACE_IN_A_REPOSITORY"
nombre: "Crear un codespace en un repositorio"
familia: "Codespaces"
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
  - "Crear un codespace en un repositorio"
---

# Crear un codespace en un repositorio

Tool `GITHUB_CREATE_A_CODESPACE_IN_A_REPOSITORY` · escritura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_CODESPACE_IN_A_REPOSITORY`
- **Familia**: Codespaces
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y la cuenta no tiene Codespaces, así que no hay un codespace real sobre el que probar; `geo` solo admite las cuatro regiones del esquema y `machine` debe existir en el repositorio.

Crea un codespace de la cuenta autenticada en un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_CODESPACE_IN_A_REPOSITORY
label: Crear un codespace en un repositorio
description: Crea un codespace de la cuenta autenticada en un repositorio.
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
    default: "obsidian-composio-tools"
  - key: ref
    label: "Rama o commit"
    default: "main"
  - key: machine
    label: "Máquina"
    default: "standardLinux32gb"
  - key: display_name
    label: "Nombre visible"
  - key: geo
    label: "Región"
    type: select
    options:
      - EuropeWest
      - SoutheastAsia
      - UsEast
      - UsWest
    default: "EuropeWest"
  - key: idle_timeout_minutes
    label: "Minutos de inactividad"
    type: number
    default: "30"
```

> [!warning] Escritura
> Consume cuota de cómputo y almacenamiento desde que se crea, aunque no se abra. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
