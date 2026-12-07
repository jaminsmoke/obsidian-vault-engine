---
tags:
  - composio
  - github-tool
slug: "GITHUB_SET_SELECTED_REPOSITORIES_FOR_A_USER_SECRET"
nombre: "Definir repos de un secreto"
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
  - "Definir repos de un secreto"
---

# Definir repos de un secreto

Tool `GITHUB_SET_SELECTED_REPOSITORIES_FOR_A_USER_SECRET` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SET_SELECTED_REPOSITORIES_FOR_A_USER_SECRET`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `selected_repository_ids` es la lista completa y va en `args`: reemplaza la selección anterior. `[]` deja el secreto sin repositorios.

Reemplaza los repositorios que pueden usar un secreto de la cuenta.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SET_SELECTED_REPOSITORIES_FOR_A_USER_SECRET
label: Definir repos de un secreto
description: Reemplaza los repositorios que pueden usar un secreto de la cuenta.
submit: Guardar repositorios
result: notice
fields:
  - key: secret_name
    label: "Nombre del secreto"
    required: true
    default: "EXAMPLE_SECRET"
args:
  selected_repository_ids:
    - 123456789
```

> [!warning] Escritura
> Reemplaza el alcance del secreto y puede dejarlo inaccesible. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
