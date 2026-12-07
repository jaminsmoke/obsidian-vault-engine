---
tags:
  - composio
  - github-tool
slug: "GITHUB_ADD_SELECTED_REPOSITORY_TO_USER_SECRET"
nombre: "Dar acceso a un repo a un secreto"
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
  - "Dar acceso a un repo a un secreto"
---

# Dar acceso a un repo a un secreto

Tool `GITHUB_ADD_SELECTED_REPOSITORY_TO_USER_SECRET` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ADD_SELECTED_REPOSITORY_TO_USER_SECRET`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `repository_id` es el id numérico del repositorio; el secreto debe existir y estar limitado a repositorios seleccionados.

Permite que un repositorio use un secreto concreto de la cuenta.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ADD_SELECTED_REPOSITORY_TO_USER_SECRET
label: Dar acceso a un repo a un secreto
description: Permite que un repositorio use un secreto concreto de la cuenta.
submit: Añadir repositorio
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
> Amplía el alcance del secreto a otro repositorio. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
