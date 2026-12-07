---
tags:
  - composio
  - github-tool
slug: "GITHUB_SET_TEAM_ACCESS_RESTRICTIONS"
nombre: "Fijar las restricciones de acceso de una rama"
familia: "Equipos y miembros"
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
  - "Fijar las restricciones de acceso de una rama"
---

# Fijar las restricciones de acceso de una rama

Tool `GITHUB_SET_TEAM_ACCESS_RESTRICTIONS` · escritura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SET_TEAM_ACCESS_RESTRICTIONS`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `teams` va en `args` y reemplaza a la lista anterior.

Sustituye la lista de equipos con permiso para saltarse las restricciones.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SET_TEAM_ACCESS_RESTRICTIONS
label: Fijar las restricciones de acceso de una rama
description: "Sustituye la lista de equipos con permiso para saltarse las restricciones."
submit: Ejecutar
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "PersonalBar"
  - key: branch
    label: "Rama"
    required: true
    default: "main"
args:
  teams: ["core"]
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Sustituye la lista: los equipos que no estén dejan de tener ese permiso.
