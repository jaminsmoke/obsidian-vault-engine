---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_OR_UPDATE_AN_ENVIRONMENT"
nombre: "Crear o actualizar un entorno"
familia: "Despliegues y Pages"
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
  - "Crear o actualizar un entorno"
---

# Crear o actualizar un entorno

Tool `GITHUB_CREATE_OR_UPDATE_AN_ENVIRONMENT` · escritura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_OR_UPDATE_AN_ENVIRONMENT`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `reviewers` va en `args` porque es una lista de equipos o personas.

Define el entorno, sus revisores, la espera y la política de ramas.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_OR_UPDATE_AN_ENVIRONMENT
label: Crear o actualizar un entorno
description: Define el entorno, sus revisores, la espera y la política de ramas.
submit: Ejecutar
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: jaminsmoke
  - key: repo
    label: "Repositorio"
    required: true
    default: PersonalBar
  - key: environment_name
    label: "Entorno"
    required: true
    default: github-pages
  - key: wait_timer
    label: "Espera (minutos)"
    type: number
    default: 0
  - key: prevent_self_review
    label: "Impide la autorrevisión"
    type: checkbox
    default: false
  - key: deployment__branch__policy__protected__branches
    label: "Solo ramas protegidas"
    type: checkbox
    default: false
  - key: deployment__branch__policy__custom__branch__policies
    label: "Ramas personalizadas"
    type: checkbox
    default: true
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
