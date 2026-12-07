---
tags:
  - composio
  - github-tool
slug: "GITHUB_FOLLOW_USER"
nombre: "Seguir a un usuario"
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
  - "Seguir a un usuario"
---

# Seguir a un usuario

Tool `GITHUB_FOLLOW_USER` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_FOLLOW_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Es idempotente: seguir a quien ya sigues no cambia nada. El usuario debe existir.

Empieza a seguir a un usuario por su login.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_FOLLOW_USER
label: Seguir a un usuario
description: Empieza a seguir a un usuario por su login.
submit: Seguir
result: notice
fields:
  - key: username
    label: "Usuario"
    required: true
    default: "jaminsmoke"
```

> [!warning] Escritura
> Aparece en la actividad pública de la cuenta y en la del usuario seguido. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
