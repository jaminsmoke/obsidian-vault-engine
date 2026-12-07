---
tags:
  - composio
  - github-tool
slug: "GITHUB_REPLACE_ALL_REPOSITORY_TOPICS"
nombre: "Reemplazar los topics de un repositorio"
familia: "Contenido y archivos"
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
  - "Reemplazar los topics de un repositorio"
---

# Reemplazar los topics de un repositorio

Tool `GITHUB_REPLACE_ALL_REPOSITORY_TOPICS` · escritura · Contenido y archivos.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REPLACE_ALL_REPOSITORY_TOPICS`
- **Familia**: Contenido y archivos
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Sustituye la lista completa: los topics que no estén en `names` desaparecen. `names` va en `args` porque es una lista.

Reemplaza todos los topics de un repositorio por la lista indicada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REPLACE_ALL_REPOSITORY_TOPICS
label: Reemplazar los topics de un repositorio
description: Reemplaza todos los topics de un repositorio por la lista indicada.
submit: Reemplazar topics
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
args:
  names:
    - obsidian
    - composio
    - github
```

> [!danger] Escritura
> Destructiva: pisa los topics existentes y elimina los que no se repitan en la lista. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
