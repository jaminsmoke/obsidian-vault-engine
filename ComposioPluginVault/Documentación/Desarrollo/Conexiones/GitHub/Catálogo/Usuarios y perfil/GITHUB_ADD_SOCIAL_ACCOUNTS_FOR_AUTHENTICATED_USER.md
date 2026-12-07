---
tags:
  - composio
  - github-tool
slug: "GITHUB_ADD_SOCIAL_ACCOUNTS_FOR_AUTHENTICATED_USER"
nombre: "Añadir cuentas sociales"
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
  - "Añadir cuentas sociales"
---

# Añadir cuentas sociales

Tool `GITHUB_ADD_SOCIAL_ACCOUNTS_FOR_AUTHENTICATED_USER` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ADD_SOCIAL_ACCOUNTS_FOR_AUTHENTICATED_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `button` con la lista en `args`: el formulario no puede enviar arrays
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `account_urls` es una lista de URLs y el formulario no puede enviar arrays, así que el ejemplo es un `button` con `args`. Solo se admiten dominios sociales que GitHub reconoce.

Añade enlaces a cuentas sociales del perfil.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: button
tool: GITHUB_ADD_SOCIAL_ACCOUNTS_FOR_AUTHENTICATED_USER
label: Añadir cuentas sociales
description: Añade enlaces a cuentas sociales del perfil.
confirm: true
variant: primary
result: notice
args:
  account_urls:
    - https://x.com/jaminsmoke
```

> [!warning] Escritura
> Publica enlaces en el perfil público de la cuenta. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
