---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_WATCHERS"
nombre: "Listar quién sigue un repositorio"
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
  - "Listar quién sigue un repositorio"
---

# Listar quién sigue un repositorio

Tool `GITHUB_LIST_WATCHERS` · lectura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_WATCHERS`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Con repositorios ajenos la tool usa `/repositories/{id}/subscribers`, que no existe, y devuelve 404; funciona con repositorios de la cuenta.

Devuelve los usuarios suscritos a las notificaciones de un repositorio.

> [!note] Respuesta verificada
> En `jaminsmoke/obsidian-composio-tools` devuelve `{ "details": [] }`: no hay suscriptores además de la cuenta.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_LIST_WATCHERS
label: Listar quién sigue un repositorio
description: Devuelve los usuarios suscritos a las notificaciones de un repositorio.
submit: Listar seguidores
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
