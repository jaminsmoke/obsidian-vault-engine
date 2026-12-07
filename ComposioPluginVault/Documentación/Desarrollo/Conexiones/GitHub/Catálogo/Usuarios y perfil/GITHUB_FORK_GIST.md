---
tags:
  - composio
  - github-tool
slug: "GITHUB_FORK_GIST"
nombre: "Bifurcar un gist"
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
  - "Bifurcar un gist"
---

# Bifurcar un gist

Tool `GITHUB_FORK_GIST` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_FORK_GIST`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Crea una copia en la cuenta autenticada; el gist original sigue siendo del autor y los cambios no se sincronizan.

Crea una copia de un gist en la cuenta autenticada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_FORK_GIST
label: Bifurcar un gist
description: Crea una copia de un gist en la cuenta autenticada.
submit: Bifurcar
result: notice
fields:
  - key: gist_id
    label: "ID del gist"
    required: true
```

> [!warning] Escritura
> Publica una copia del gist en tu cuenta, visible según la visibilidad del original. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
