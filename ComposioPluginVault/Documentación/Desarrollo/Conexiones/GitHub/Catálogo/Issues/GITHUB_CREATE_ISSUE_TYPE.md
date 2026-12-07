---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_ISSUE_TYPE"
nombre: "Crear tipo de issue en la organización"
familia: "Issues"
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
  - "Crear tipo de issue en la organización"
---
# Crear tipo de issue en la organización

Tool `GITHUB_CREATE_ISSUE_TYPE` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_ISSUE_TYPE`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Requiere administración de la organización. Type de issue es una función de organización; `SiberIA-Solutions` es la org de prueba.

Crea un tipo de issue para una organización: nombre, color, descripción y si queda activo.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_ISSUE_TYPE
label: "Crear tipo de issue en la organización"
description: "Crea un tipo de issue para una organización: nombre, color, descripción y si queda activo."
submit: Ejecutar
result: notice
fields:
  - key: name
    label: "Nombre"
    required: true
    default: Incidente
  - key: is_enabled
    label: "Activo"
    type: checkbox
    required: true
    default: true
  - key: color
    label: "Color"
    type: select
    default: red
    options:
      - "gray"
      - "blue"
      - "green"
      - "yellow"
      - "orange"
      - "red"
      - "pink"
      - "purple"
  - key: description
    label: "Descripción"
    placeholder: "Algo se ha roto en producción"
args:
  org: "SiberIA-Solutions"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
