---
tags:
  - composio
  - github-tool
slug: "GITHUB_BLOCK_USER"
nombre: "Bloquear a una cuenta"
familia: "Equipos y miembros"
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
  - "Bloquear a una cuenta"
---

# Bloquear a una cuenta

Tool `GITHUB_BLOCK_USER` · escritura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_BLOCK_USER`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación.

Bloquea a esa cuenta para tu usuario: no puede seguirte ni interactuar contigo.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_BLOCK_USER
label: Bloquear a una cuenta
description: "Bloquea a esa cuenta para tu usuario: no puede seguirte ni interactuar contigo."
submit: Ejecutar
result: notice
fields:
  - key: username
    label: "Cuenta"
    required: true
    default: "jaminsmoke"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> La cuenta deja de poder seguirte o comentar en tus repositorios.
