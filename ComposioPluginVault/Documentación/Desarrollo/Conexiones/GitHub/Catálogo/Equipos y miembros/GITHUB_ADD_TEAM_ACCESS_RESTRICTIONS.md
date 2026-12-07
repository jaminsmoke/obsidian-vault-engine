---
tags:
  - composio
  - github-tool
slug: "GITHUB_ADD_TEAM_ACCESS_RESTRICTIONS"
nombre: "Añadir equipos a las restricciones de una rama"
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
  - "Añadir equipos a las restricciones de una rama"
---

# Añadir equipos a las restricciones de una rama

Tool `GITHUB_ADD_TEAM_ACCESS_RESTRICTIONS` · escritura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ADD_TEAM_ACCESS_RESTRICTIONS`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. La rama debe estar protegida; `teams` va en `args`.

Suma equipos a la lista que puede saltarse las restricciones de una rama protegida.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ADD_TEAM_ACCESS_RESTRICTIONS
label: Añadir equipos a las restricciones de una rama
description: "Suma equipos a la lista que puede saltarse las restricciones de una rama protegida."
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
> Esos equipos podrán fusionar en la rama sin cumplir las restricciones.
