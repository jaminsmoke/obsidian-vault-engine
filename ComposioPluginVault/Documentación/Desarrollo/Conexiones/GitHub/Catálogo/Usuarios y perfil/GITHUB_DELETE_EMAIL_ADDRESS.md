---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_EMAIL_ADDRESS"
nombre: "Borrar un correo"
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
  - "Borrar un correo"
---

# Borrar un correo

Tool `GITHUB_DELETE_EMAIL_ADDRESS` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_EMAIL_ADDRESS`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `button` con la lista en `args`: el formulario no puede enviar arrays
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `emails` es una lista, así que el ejemplo es un `button` con `args` en lugar de un formulario. No se puede borrar el correo principal y los commits antiguos conservan la atribución.

Elimina correos de la cuenta autenticada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: button
tool: GITHUB_DELETE_EMAIL_ADDRESS
label: Borrar un correo
description: Elimina correos de la cuenta autenticada.
confirm: true
variant: danger
result: notice
args:
  emails:
    - usuario-01@example.com
```

> [!danger] Escritura
> Destructiva: el correo deja de recibir notificaciones y de identificar commits. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
