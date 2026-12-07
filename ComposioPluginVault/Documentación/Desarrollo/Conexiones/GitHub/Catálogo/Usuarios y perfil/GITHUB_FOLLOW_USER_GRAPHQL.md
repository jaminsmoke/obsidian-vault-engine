---
tags:
  - composio
  - github-tool
slug: "GITHUB_FOLLOW_USER_GRAPHQL"
nombre: "Seguir a un usuario (GraphQL)"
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
  - "Seguir a un usuario (GraphQL)"
---

# Seguir a un usuario (GraphQL)

Tool `GITHUB_FOLLOW_USER_GRAPHQL` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_FOLLOW_USER_GRAPHQL`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Usa GraphQL y exige el **node ID** del usuario (`userId`), no el login. Equivale a `FOLLOW_USER`.

Empieza a seguir a un usuario identificado por su node ID.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_FOLLOW_USER_GRAPHQL
label: Seguir a un usuario (GraphQL)
description: Empieza a seguir a un usuario identificado por su node ID.
submit: Seguir
result: notice
fields:
  - key: userId
    label: "Node ID del usuario"
    required: true
```

> [!warning] Escritura
> Cambia la lista de seguidos de la cuenta. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
