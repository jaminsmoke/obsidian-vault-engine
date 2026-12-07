---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_REPOSITORY_FOR_THE_AUTHENTICATED_USER"
nombre: "Crear un repositorio"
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
  - "Crear un repositorio"
---

# Crear un repositorio

Tool `GITHUB_CREATE_A_REPOSITORY_FOR_THE_AUTHENTICATED_USER` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_REPOSITORY_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `private` decide la visibilidad desde el primer commit; `auto_init` crea un README y una rama inicial. Los valores por defecto de merge son los de GitHub.

Crea un repositorio nuevo en la cuenta autenticada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_REPOSITORY_FOR_THE_AUTHENTICATED_USER
label: Crear un repositorio
description: Crea un repositorio nuevo en la cuenta autenticada.
submit: Crear repositorio
result: notice
fields:
  - key: name
    label: "Nombre"
    required: true
    default: "repositorio-de-prueba"
  - key: description
    label: "Descripción"
  - key: private
    label: "Privado"
    type: checkbox
    default: "true"
  - key: auto_init
    label: "Inicializar con README"
    type: checkbox
    default: "false"
```

> [!warning] Escritura
> Crea un repositorio real en la cuenta; si se deja público, queda visible al instante. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
