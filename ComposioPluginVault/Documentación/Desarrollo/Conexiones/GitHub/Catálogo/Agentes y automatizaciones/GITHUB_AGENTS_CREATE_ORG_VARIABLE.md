---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENTS_CREATE_ORG_VARIABLE"
nombre: "Crear una variable de organización"
familia: "Agentes y automatizaciones"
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
  - "Crear una variable de organización"
---

# Crear una variable de organización

Tool `GITHUB_AGENTS_CREATE_ORG_VARIABLE` · escritura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENTS_CREATE_ORG_VARIABLE`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, como en el resto de escrituras de organización. `visibility` decide el alcance y `selected_repository_ids` es una lista que va en `args`.

Crea una variable de Actions compartida por una organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_AGENTS_CREATE_ORG_VARIABLE
label: Crear una variable de organización
description: Crea una variable de Actions compartida por una organización.
submit: Crear variable
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: name
    label: "Nombre"
    required: true
    default: "ENTORNO"
  - key: value
    label: "Valor"
    type: textarea
    required: true
    default: "produccion"
  - key: visibility
    label: "Visibilidad"
    type: select
    options:
      - all
      - private
      - selected
    required: true
    default: "private"
```

> [!warning] Escritura
> Si la visibilidad es `all`, cualquier repositorio de la organización lee el valor. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
