---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_THE_AUTHENTICATED_USER"
nombre: "Actualizar el perfil"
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
  - "Actualizar el perfil"
---

# Actualizar el perfil

Tool `GITHUB_UPDATE_THE_AUTHENTICATED_USER` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_THE_AUTHENTICATED_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `email` cambia el correo **público** del perfil, no el de la cuenta; `hireable` es un booleano y el resto son textos que quedan visibles en el perfil.

Cambia nombre, bio, empresa, ubicación, blog y correo público del perfil.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_THE_AUTHENTICATED_USER
label: Actualizar el perfil
description: Cambia nombre, bio, empresa, ubicación, blog y correo público del perfil.
submit: Guardar perfil
result: notice
fields:
  - key: name
    label: "Nombre"
  - key: bio
    label: "Bio"
    type: textarea
  - key: company
    label: "Empresa"
  - key: location
    label: "Ubicación"
  - key: blog
    label: "Blog"
  - key: email
    label: "Correo público"
  - key: twitter_username
    label: "Usuario de X"
  - key: hireable
    label: "Disponible para trabajar"
    type: checkbox
    default: "false"
```

> [!warning] Escritura
> Cambia datos visibles del perfil público de la cuenta. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
