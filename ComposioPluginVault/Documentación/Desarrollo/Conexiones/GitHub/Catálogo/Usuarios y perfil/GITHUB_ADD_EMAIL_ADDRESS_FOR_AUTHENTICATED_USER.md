---
tags:
  - composio
  - github-tool
slug: "GITHUB_ADD_EMAIL_ADDRESS_FOR_AUTHENTICATED_USER"
nombre: "Añadir un correo"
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
  - "Añadir un correo"
---

# Añadir un correo

Tool `GITHUB_ADD_EMAIL_ADDRESS_FOR_AUTHENTICATED_USER` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ADD_EMAIL_ADDRESS_FOR_AUTHENTICATED_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `button` con la lista en `args`: el formulario no puede enviar arrays
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `emails` es una lista y el formulario no puede enviar arrays, así que el ejemplo es un `button` con la lista en `args`. GitHub manda un correo de verificación y el correo no queda activo hasta confirmarlo.

Añade uno o varios correos a la cuenta autenticada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: button
tool: GITHUB_ADD_EMAIL_ADDRESS_FOR_AUTHENTICATED_USER
label: Añadir un correo
description: Añade uno o varios correos a la cuenta autenticada.
confirm: true
variant: primary
result: notice
args:
  emails:
    - usuario-01@example.com
```

> [!warning] Escritura
> Vincula un correo nuevo a la cuenta; hasta verificarlo no sirve para notificaciones. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
