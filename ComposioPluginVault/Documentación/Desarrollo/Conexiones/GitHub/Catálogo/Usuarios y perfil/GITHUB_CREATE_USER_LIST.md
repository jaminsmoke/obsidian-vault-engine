---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_USER_LIST"
nombre: "Crear una lista de usuarios"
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
  - "Crear una lista de usuarios"
---

# Crear una lista de usuarios

Tool `GITHUB_CREATE_USER_LIST` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_USER_LIST`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Usa GraphQL; la lista nace privada salvo que se indique lo contrario. El `name` debe ser único para la cuenta.

Crea una lista personal de usuarios con nombre y descripción.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_USER_LIST
label: Crear una lista de usuarios
description: Crea una lista personal de usuarios con nombre y descripción.
submit: Crear lista
result: notice
fields:
  - key: name
    label: "Nombre"
    required: true
    default: "Colaboradores"
  - key: description
    label: "Descripción"
```

> [!warning] Escritura
> Crea una lista personal que se usará en filtros y menciones. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
