---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENTS_SET_SELECTED_REPOS_FOR_ORG_VARIABLE"
nombre: "Asignar repositorios a una variable"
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
  - "Asignar repositorios a una variable"
---

# Asignar repositorios a una variable

Tool `GITHUB_AGENTS_SET_SELECTED_REPOS_FOR_ORG_VARIABLE` · escritura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENTS_SET_SELECTED_REPOS_FOR_ORG_VARIABLE`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`. **Reemplaza** la lista completa: `selected_repository_ids` es una lista de ids numéricos y va en `args`.

Define qué repositorios ven una variable de organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_AGENTS_SET_SELECTED_REPOS_FOR_ORG_VARIABLE
label: Asignar repositorios a una variable
description: Define qué repositorios ven una variable de organización.
submit: Guardar repositorios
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
args:
  selected_repository_ids:
    - 123456789
```

> [!warning] Escritura
> Sustituye el alcance anterior: los repositorios omitidos dejan de leer la variable. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
