---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_REPOSITORY_VARIABLE"
nombre: "Ver una variable de repositorio"
familia: "Repositorios"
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
  - "Ver una variable de repositorio"
---

# Ver una variable de repositorio

Tool `GITHUB_GET_A_REPOSITORY_VARIABLE` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_A_REPOSITORY_VARIABLE`
- **Familia**: Repositorios
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: La variable tiene que existir y el nombre va tal cual, en mayúsculas si así se creó. Con un nombre inexistente la API responde 404.

Devuelve el valor de una variable de Actions del repositorio.

> [!note] Respuesta verificada
> En el repositorio de prueba, con `name: TEST`, devuelve `value: "1"`, `name: "TEST"` y las fechas de creación y actualización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_GET_A_REPOSITORY_VARIABLE
label: Ver una variable de repositorio
description: Devuelve el valor de una variable de Actions del repositorio.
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
  - key: name
    label: "Nombre de la variable"
    required: true
    default: "TEST"

```
