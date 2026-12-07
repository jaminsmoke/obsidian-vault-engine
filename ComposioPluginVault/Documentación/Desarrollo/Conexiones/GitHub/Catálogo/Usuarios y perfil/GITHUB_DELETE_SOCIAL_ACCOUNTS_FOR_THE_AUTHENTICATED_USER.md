---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_SOCIAL_ACCOUNTS_FOR_THE_AUTHENTICATED_USER"
nombre: "Quitar cuentas sociales"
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
  - "Quitar cuentas sociales"
---

# Quitar cuentas sociales

Tool `GITHUB_DELETE_SOCIAL_ACCOUNTS_FOR_THE_AUTHENTICATED_USER` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_SOCIAL_ACCOUNTS_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `button` con la lista en `args`: el formulario no puede enviar arrays
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `account_urls` es una lista de URLs absolutas y el formulario no puede enviar arrays, así que el ejemplo es un `button` con `args`. Quitar un enlace es reversible volviendo a añadirlo.

Elimina enlaces a cuentas sociales del perfil.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: button
tool: GITHUB_DELETE_SOCIAL_ACCOUNTS_FOR_THE_AUTHENTICATED_USER
label: Quitar cuentas sociales
description: Elimina enlaces a cuentas sociales del perfil.
confirm: true
variant: danger
result: notice
args:
  account_urls:
    - https://x.com/jaminsmoke
```

> [!danger] Escritura
> Destructiva: retira los enlaces sociales del perfil público sin aviso. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
