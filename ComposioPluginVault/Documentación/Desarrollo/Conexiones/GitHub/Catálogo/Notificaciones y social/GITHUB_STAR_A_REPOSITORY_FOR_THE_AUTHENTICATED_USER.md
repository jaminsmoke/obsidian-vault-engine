---
tags:
  - composio
  - github-tool
slug: "GITHUB_STAR_A_REPOSITORY_FOR_THE_AUTHENTICATED_USER"
nombre: "Dar estrella a un repositorio"
familia: "Notificaciones y social"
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
  - "Dar estrella a un repositorio"
---

# Dar estrella a un repositorio

Tool `GITHUB_STAR_A_REPOSITORY_FOR_THE_AUTHENTICATED_USER` · escritura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_STAR_A_REPOSITORY_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Es idempotente y no falla si ya tenía estrella; la estrella es pública en el perfil de la cuenta.

Marca un repositorio con estrella para la cuenta autenticada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_STAR_A_REPOSITORY_FOR_THE_AUTHENTICATED_USER
label: Dar estrella a un repositorio
description: Marca un repositorio con estrella para la cuenta autenticada.
submit: Dar estrella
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
```

> [!warning] Escritura
> Añade el repositorio a los destacados públicos de la cuenta. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
