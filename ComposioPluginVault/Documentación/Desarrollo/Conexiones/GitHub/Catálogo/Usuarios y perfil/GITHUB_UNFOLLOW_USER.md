---
tags:
  - composio
  - github-tool
slug: "GITHUB_UNFOLLOW_USER"
nombre: "Dejar de seguir (GraphQL)"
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
  - "Dejar de seguir (GraphQL)"
---

# Dejar de seguir (GraphQL)

Tool `GITHUB_UNFOLLOW_USER` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UNFOLLOW_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Usa GraphQL con el node ID del usuario y es idempotente.

Deja de seguir a un usuario identificado por su node ID.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UNFOLLOW_USER
label: Dejar de seguir (GraphQL)
description: Deja de seguir a un usuario identificado por su node ID.
submit: Dejar de seguir
result: notice
fields:
  - key: user_id
    label: "Node ID del usuario"
    required: true
```

> [!warning] Escritura
> Corta la suscripción a la actividad del usuario. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
