---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_ENVIRONMENT_SECRET"
nombre: "Borrar secreto de entorno"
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
  - "Borrar secreto de entorno"
---

# Borrar secreto de entorno

Tool `GITHUB_DELETE_ENVIRONMENT_SECRET` · escritura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_ENVIRONMENT_SECRET`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación.

Elimina un secreto del entorno.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_ENVIRONMENT_SECRET
label: Borrar secreto de entorno
description: Elimina un secreto del entorno.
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
  - key: secret_name
    label: "Secreto"
    required: true
    default: COMPOSIO_API_KEY
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Los workflows que lean ese secreto se quedan sin valor.
