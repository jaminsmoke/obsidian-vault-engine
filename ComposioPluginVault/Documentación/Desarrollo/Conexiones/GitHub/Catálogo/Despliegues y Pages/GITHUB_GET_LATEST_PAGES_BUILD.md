---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_LATEST_PAGES_BUILD"
nombre: "Último build de Pages"
familia: "Despliegues y Pages"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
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
  - "Último build de Pages"
---

# Último build de Pages

Tool `GITHUB_GET_LATEST_PAGES_BUILD` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_LATEST_PAGES_BUILD`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: `duration` va en milisegundos; con el build legacy el campo `id` del build viene a `null`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_LATEST_PAGES_BUILD
label: Último build de Pages
refresh: manual
props:
  - path: status
    label: "Estado"
  - path: duration
    label: "Duración (ms)"
  - path: commit
    label: "Commit"
  - path: created_at
    label: "Creado"
args:
  owner: jaminsmoke
  repo: PersonalBar
```
