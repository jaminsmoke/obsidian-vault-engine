---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_A_SECRET_FOR_THE_AUTHENTICATED_USER"
nombre: "Borrar un secreto del usuario"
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
  - "Borrar un secreto del usuario"
---

# Borrar un secreto del usuario

Tool `GITHUB_DELETE_A_SECRET_FOR_THE_AUTHENTICATED_USER` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_A_SECRET_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Borra el secreto para todos los codespaces de la cuenta; no se puede recuperar el valor.

Elimina un secreto de Codespaces de la cuenta autenticada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_A_SECRET_FOR_THE_AUTHENTICATED_USER
label: Borrar un secreto del usuario
description: Elimina un secreto de Codespaces de la cuenta autenticada.
submit: Borrar secreto
result: notice
fields:
  - key: secret_name
    label: "Nombre del secreto"
    required: true
    default: "EXAMPLE_SECRET"
```

> [!danger] Escritura
> Destructiva: los codespaces que usen ese secreto fallarán al arrancar. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
