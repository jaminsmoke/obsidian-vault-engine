---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENTS_REMOVE_SELECTED_REPO_FROM_ORG_VARIABLE"
nombre: "Quitar un repositorio de una variable"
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
  - "Quitar un repositorio de una variable"
---

# Quitar un repositorio de una variable

Tool `GITHUB_AGENTS_REMOVE_SELECTED_REPO_FROM_ORG_VARIABLE` · escritura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENTS_REMOVE_SELECTED_REPO_FROM_ORG_VARIABLE`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`. Es idempotente; el repositorio deja de ver la variable y los workflows que la usan pueden fallar.

Retira el acceso de un repositorio a una variable de organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_AGENTS_REMOVE_SELECTED_REPO_FROM_ORG_VARIABLE
label: Quitar un repositorio de una variable
description: Retira el acceso de un repositorio a una variable de organización.
submit: Quitar repositorio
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
  - key: repository_id
    label: "ID del repositorio"
    required: true
    default: "123456789"
```

> [!danger] Escritura destructiva
> El repositorio pierde el valor y sus workflows pueden romperse. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
