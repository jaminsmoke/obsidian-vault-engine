---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_A_GIST"
nombre: "Editar un gist"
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
  - "Editar un gist"
---

# Editar un gist

Tool `GITHUB_UPDATE_A_GIST` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_A_GIST`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `files` es un JSON con los archivos a crear o reemplazar; los que no aparezcan se conservan. `gist_id` es el id alfanumérico del gist.

Cambia la descripción o los archivos de un gist existente.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_A_GIST
label: Editar un gist
description: Cambia la descripción o los archivos de un gist existente.
submit: Guardar gist
result: notice
fields:
  - key: gist_id
    label: "ID del gist"
    required: true
  - key: description
    label: "Descripción"
  - key: files
    label: "Archivos (JSON)"
    type: textarea
```

> [!warning] Escritura
> Reescribe el contenido del gist y su historial de revisiones. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
