---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_CODESPACE_FOR_THE_AUTHENTICATED_USER"
nombre: "Crear un codespace suelto"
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
  - "Crear un codespace suelto"
---

# Crear un codespace suelto

Tool `GITHUB_CREATE_A_CODESPACE_FOR_THE_AUTHENTICATED_USER` · escritura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_CODESPACE_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Codespaces
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: La cuenta no tiene Codespaces, así que no hay un codespace real sobre el que probar; el esquema no marca campos obligatorios, pero hace falta `repository_id` **o** `pull_request`; aquí se usa el id del repositorio.

Crea un codespace de la cuenta a partir de un repositorio por id.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_CODESPACE_FOR_THE_AUTHENTICATED_USER
label: Crear un codespace suelto
description: Crea un codespace de la cuenta a partir de un repositorio por id.
submit: Crear codespace
result: notice
fields:
  - key: repository_id
    label: "ID del repositorio"
    type: number
    required: true
    default: "123456789"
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
> Consume cuota desde la creación; pararlo no borra el almacenamiento. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
