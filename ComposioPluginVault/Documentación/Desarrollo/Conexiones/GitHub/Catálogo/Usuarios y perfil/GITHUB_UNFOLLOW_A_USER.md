---
tags:
  - composio
  - github-tool
slug: "GITHUB_UNFOLLOW_A_USER"
nombre: "Dejar de seguir a un usuario"
familia: "Usuarios y perfil"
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
  - "Dejar de seguir a un usuario"
---

# Dejar de seguir a un usuario

Tool `GITHUB_UNFOLLOW_A_USER` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UNFOLLOW_A_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Es idempotente y no avisa al usuario; deja de ver su actividad en el feed.

Deja de seguir a un usuario por su login.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UNFOLLOW_A_USER
label: Dejar de seguir a un usuario
description: Deja de seguir a un usuario por su login.
submit: Dejar de seguir
result: notice
fields:
  - key: username
    label: "Usuario"
    required: true
    default: "jaminsmoke"
```

> [!warning] Escritura
> Corta la suscripción a la actividad del usuario; es reversible volviendo a seguirle. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
