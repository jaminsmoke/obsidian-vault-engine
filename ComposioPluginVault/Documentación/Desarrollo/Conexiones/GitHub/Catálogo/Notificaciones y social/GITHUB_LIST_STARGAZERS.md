---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_STARGAZERS"
nombre: "Listar quién dio estrella"
familia: "Notificaciones y social"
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
  - "Listar quién dio estrella"
---

# Listar quién dio estrella

Tool `GITHUB_LIST_STARGAZERS` · lectura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_STARGAZERS`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Solo responde con repositorios de la propia cuenta: con repositorios de terceros la tool construye `/repositories/{id}/stargazers`, un endpoint que no existe, y devuelve 404.

Devuelve los usuarios que han marcado un repositorio con estrella.

> [!note] Respuesta verificada
> En `jaminsmoke/obsidian-composio-tools` devuelve `{ "stargazers": [] }`: la llamada funciona y el repositorio no tiene estrellas.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_LIST_STARGAZERS
label: Listar quién dio estrella
description: Devuelve los usuarios que han marcado un repositorio con estrella.
submit: Listar estrellas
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
  - key: per_page
    label: "Resultados por página"
    type: number
    default: "30"
```
