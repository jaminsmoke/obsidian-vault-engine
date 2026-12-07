---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_AN_ENVIRONMENT_VARIABLE"
nombre: "Actualizar variable de entorno"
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
  - "Actualizar variable de entorno"
---

# Actualizar variable de entorno

Tool `GITHUB_UPDATE_AN_ENVIRONMENT_VARIABLE` · escritura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_AN_ENVIRONMENT_VARIABLE`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación.

Cambia el valor o el nombre de una variable del entorno.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_AN_ENVIRONMENT_VARIABLE
label: Actualizar variable de entorno
description: Cambia el valor o el nombre de una variable del entorno.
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
  - key: name
    label: "Variable"
    required: true
    default: DEFAULT_BRANCH
  - key: new_name
    label: "Nuevo nombre"
  - key: value
    label: "Valor"
    default: main
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
