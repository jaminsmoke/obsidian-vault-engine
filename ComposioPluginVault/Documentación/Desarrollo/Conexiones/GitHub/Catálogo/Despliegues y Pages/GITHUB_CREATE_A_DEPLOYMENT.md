---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_DEPLOYMENT"
nombre: "Crear un despliegue"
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
  - "Crear un despliegue"
---

# Crear un despliegue

Tool `GITHUB_CREATE_A_DEPLOYMENT` · escritura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_DEPLOYMENT`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `payload` y `required_contexts` van en `args`.

Registra un despliegue de una rama o commit en un entorno.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_DEPLOYMENT
label: Crear un despliegue
description: Registra un despliegue de una rama o commit en un entorno.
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
  - key: ref
    label: "Rama o commit"
    required: true
    default: gh-pages
  - key: environment
    label: "Entorno"
    default: github-pages
  - key: description
    label: "Descripción"
  - key: transient_environment
    label: "Entorno transitorio"
    type: checkbox
    default: false
  - key: production_environment
    label: "Entorno de producción"
    type: checkbox
    default: false
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
