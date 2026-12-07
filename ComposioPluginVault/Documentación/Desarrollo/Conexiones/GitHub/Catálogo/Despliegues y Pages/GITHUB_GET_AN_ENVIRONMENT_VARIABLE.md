---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_AN_ENVIRONMENT_VARIABLE"
nombre: "Ver una variable de un entorno"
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
  - "Ver una variable de un entorno"
---

# Ver una variable de un entorno

Tool `GITHUB_GET_AN_ENVIRONMENT_VARIABLE` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_AN_ENVIRONMENT_VARIABLE`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura; el recurso tiene que existir en el entorno indicado
- **Limitaciones**: A diferencia de los secretos, la variable sí devuelve su `value`. El entorno y la variable tienen que existir.

Devuelve una variable de entorno con su valor.

> [!note] Respuesta verificada
> En el entorno `produccion` con la variable `ENVVAL` devuelve `{ "name": "ENVVAL", "value": "valor-de-prueba", "created_at": "2026-12-07T10:38:15Z" }`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_GET_AN_ENVIRONMENT_VARIABLE
label: Ver una variable de un entorno
description: Devuelve una variable de entorno con su valor.
submit: Ver variable
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "obsidian-composio-tools"
  - key: environment_name
    label: "Entorno"
    required: true
    default: "produccion"
  - key: name
    label: "Nombre de la variable"
    required: true
    default: "ENVVAL"
```
