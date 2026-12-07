---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_CODESPACE"
nombre: "Editar un codespace"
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
  - "Editar un codespace"
---

# Editar un codespace

Tool `GITHUB_UPDATE_CODESPACE` · escritura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_CODESPACE`
- **Familia**: Codespaces
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: La cuenta no tiene Codespaces, así que no hay un codespace real sobre el que probar; cambiar de máquina solo se aplica al siguiente arranque; `recent_folders` es una lista y va en `args`.

Cambia la máquina, el nombre visible o las carpetas recientes de un codespace.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_CODESPACE
label: Editar un codespace
description: Cambia la máquina, el nombre visible o las carpetas recientes de un codespace.
submit: Guardar codespace
result: notice
fields:
  - key: codespace_name
    label: "Nombre del codespace"
    required: true
    default: "ideal-waddle-abc123"
  - key: machine
    label: "Máquina"
    default: "standardLinux32gb"
  - key: display_name
    label: "Nombre visible"
args:
  recent_folders:
    - /workspaces
```

> [!warning] Escritura
> Cambiar la máquina altera el coste por hora al siguiente arranque. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
