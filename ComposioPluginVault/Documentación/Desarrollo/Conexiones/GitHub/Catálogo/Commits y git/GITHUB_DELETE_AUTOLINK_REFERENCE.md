---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_AUTOLINK_REFERENCE"
nombre: "Borrar una referencia autolink"
familia: "Commits y git"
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
  - "Borrar una referencia autolink"
---

# Borrar una referencia autolink

Tool `GITHUB_DELETE_AUTOLINK_REFERENCE` · escritura · Commits y git.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_AUTOLINK_REFERENCE`
- **Familia**: Commits y git
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `autolink_id` se obtiene de la lista de autolinks; al borrarlo, las referencias de ese prefijo dejan de convertirse en enlaces.

Elimina una regla de autolink del repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_AUTOLINK_REFERENCE
label: Borrar una referencia autolink
description: Elimina una regla de autolink del repositorio.
submit: Borrar autolink
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "PersonalBar"
  - key: autolink_id
    label: "ID de autolink"
    type: number
    required: true
```

> [!danger] Escritura
> Destructiva: rompe los enlaces automáticos de ese prefijo en todo el repositorio. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
