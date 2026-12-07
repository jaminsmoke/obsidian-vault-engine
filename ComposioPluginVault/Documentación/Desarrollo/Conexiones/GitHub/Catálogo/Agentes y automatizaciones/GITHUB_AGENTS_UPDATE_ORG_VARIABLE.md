---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENTS_UPDATE_ORG_VARIABLE"
nombre: "Actualizar una variable de organización"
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
  - "Actualizar una variable de organización"
---

# Actualizar una variable de organización

Tool `GITHUB_AGENTS_UPDATE_ORG_VARIABLE` · escritura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENTS_UPDATE_ORG_VARIABLE`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`. Si cambias la visibilidad a `selected`, la lista de repositorios va en `args`.

Cambia el valor o el alcance de una variable de organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_AGENTS_UPDATE_ORG_VARIABLE
label: Actualizar una variable de organización
description: Cambia el valor o el alcance de una variable de organización.
submit: Guardar variable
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
    default: "staging"
  - key: visibility
    label: "Visibilidad"
    type: select
    options:
      - all
      - private
      - selected
    default: "private"
```

> [!warning] Escritura
> Cambia lo que leen todos los repositorios con acceso a la variable. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
