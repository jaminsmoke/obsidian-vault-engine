---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_USER_LIST"
nombre: "Borrar una lista de usuarios"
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
  - "Borrar una lista de usuarios"
---

# Borrar una lista de usuarios

Tool `GITHUB_DELETE_USER_LIST` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_USER_LIST`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Usa GraphQL con el node ID; borrar la lista no borra a los usuarios que contenía.

Elimina una lista personal de usuarios.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_USER_LIST
label: Borrar una lista de usuarios
description: Elimina una lista personal de usuarios.
submit: Borrar lista
result: notice
fields:
  - key: listId
    label: "Node ID de la lista"
    required: true
```

> [!danger] Escritura
> Destructiva: la lista y sus miembros desaparecen sin vuelta atrás. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
