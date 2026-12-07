---
tags:
  - composio
  - github-tool
slug: "GITHUB_MAP_A_COMMIT_AUTHOR"
nombre: "Asignar autor de un commit importado"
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
  - "Asignar autor de un commit importado"
---

# Asignar autor de un commit importado

Tool `GITHUB_MAP_A_COMMIT_AUTHOR` · escritura · Commits y git.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_MAP_A_COMMIT_AUTHOR`
- **Familia**: Commits y git
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Solo aplica a importaciones en curso: `author_id` viene del proceso de importación y no existe fuera de él. Corrige la atribución de commits, no su contenido.

Corrige el nombre o correo de un autor durante una importación de repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_MAP_A_COMMIT_AUTHOR
label: Asignar autor de un commit importado
description: Corrige el nombre o correo de un autor durante una importación de repositorio.
submit: Asignar autor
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
  - key: author_id
    label: "ID de autor"
    type: number
    required: true
  - key: name
    label: "Nombre"
  - key: email
    label: "Correo"
```

> [!warning] Escritura
> Cambia la autoría que verá GitHub en la importación. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
