---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_DEPLOY_KEYS"
nombre: "Listar claves de despliegue"
familia: "Despliegues y Pages"
tipo: "lectura"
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
  - "Listar claves de despliegue"
---

# Listar claves de despliegue

Tool `GITHUB_LIST_DEPLOY_KEYS` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_DEPLOY_KEYS`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Solo claves del repositorio; las claves de organización no aparecen aquí.

Lista las claves de despliegue de un repositorio.

> [!note] Respuesta verificada
> En `jaminsmoke/PersonalBar` devuelve `{ "deploy_keys": [] }`: el repositorio no tiene claves de despliegue.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_LIST_DEPLOY_KEYS
label: Listar claves de despliegue
description: Lista las claves de despliegue de un repositorio.
submit: Listar claves
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "PersonalBar"
  - key: per_page
    label: "Resultados por página"
    type: number
    default: "30"
```
