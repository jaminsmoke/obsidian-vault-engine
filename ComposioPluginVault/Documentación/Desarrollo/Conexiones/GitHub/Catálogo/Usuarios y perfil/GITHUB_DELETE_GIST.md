---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_GIST"
nombre: "Borrar un gist"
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
  - "Borrar un gist"
---

# Borrar un gist

Tool `GITHUB_DELETE_GIST` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_GIST`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Es idempotente: borra el gist, sus comentarios y sus forks dejan de estar enlazados.

Elimina un gist de la cuenta autenticada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_GIST
label: Borrar un gist
description: Elimina un gist de la cuenta autenticada.
submit: Borrar gist
result: notice
fields:
  - key: gist_id
    label: "ID del gist"
    required: true
```

> [!danger] Escritura
> Destructiva: el gist y sus comentarios desaparecen sin vuelta atrás. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
