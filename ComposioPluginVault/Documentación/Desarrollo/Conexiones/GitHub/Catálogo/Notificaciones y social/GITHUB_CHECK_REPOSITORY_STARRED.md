---
tags:
  - composio
  - github-tool
slug: "GITHUB_CHECK_REPOSITORY_STARRED"
nombre: "Check if a repository is starred"
familia: "Notificaciones y social"
tipo: "lectura"
bloque_recomendado:
  - value
bloque_compatible:
  - value
  - fields
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Comprobar repositorio destacado"
---

# Comprobar repositorio destacado

Tool `GITHUB_CHECK_REPOSITORY_STARRED` · lectura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CHECK_REPOSITORY_STARRED`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `value` con `is_starred` y `format: boolean`
- **Limitaciones**: `owner` y `repo` son obligatorios. Devuelve `is_starred: false` si el repositorio no está destacado, sin lanzar error.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## ¿Está destacado?

```composio
type: value
tool: GITHUB_CHECK_REPOSITORY_STARRED
path: is_starred
label: ¿Repositorio destacado?
format: boolean
refresh: manual
args:
  owner: stablyai
  repo: orca
```

## Resultado completo

```composio
type: fields
tool: GITHUB_CHECK_REPOSITORY_STARRED
label: Comprobación
refresh: manual
props:
  - path: is_starred
    label: Destacado
    format: boolean
  - path: status_code
    label: Código
    format: number
  - path: message
    label: Mensaje
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```
