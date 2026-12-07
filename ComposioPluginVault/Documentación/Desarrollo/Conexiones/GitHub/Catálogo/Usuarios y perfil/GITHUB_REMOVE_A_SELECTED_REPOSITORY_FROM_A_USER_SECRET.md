---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_A_SELECTED_REPOSITORY_FROM_A_USER_SECRET"
nombre: "Quitar acceso a un repo de un secreto"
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
  - "Quitar acceso a un repo de un secreto"
---

# Quitar acceso a un repo de un secreto

Tool `GITHUB_REMOVE_A_SELECTED_REPOSITORY_FROM_A_USER_SECRET` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_A_SELECTED_REPOSITORY_FROM_A_USER_SECRET`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Es idempotente; el secreto sigue existiendo para el resto de repositorios seleccionados.

Retira un repositorio del alcance de un secreto de la cuenta.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REMOVE_A_SELECTED_REPOSITORY_FROM_A_USER_SECRET
label: Quitar acceso a un repo de un secreto
description: Retira un repositorio del alcance de un secreto de la cuenta.
submit: Quitar repositorio
result: notice
fields:
  - key: secret_name
    label: "Nombre del secreto"
    required: true
    default: "EXAMPLE_SECRET"
  - key: repository_id
    label: "ID del repositorio"
    type: number
    required: true
```

> [!warning] Escritura
> Ese repositorio deja de recibir el secreto y puede fallar su build. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
