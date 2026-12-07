---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_GITHUB_PAGES_BUILDS"
nombre: "Builds de Pages"
familia: "Despliegues y Pages"
tipo: "lectura"
bloque_recomendado:
  - list
bloque_compatible:
  - list
  - value
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Builds de Pages"
---

# Builds de Pages

Tool `GITHUB_LIST_GITHUB_PAGES_BUILDS` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_GITHUB_PAGES_BUILDS`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list` con los datos de la respuesta
- **Limitaciones**: El repo tiene un único build, de 25 s, con el `id` a `null` por ser legacy.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: list
tool: GITHUB_LIST_GITHUB_PAGES_BUILDS
path: details
label: Builds de Pages
item: "{{status}} · {{created_at}}"
subtitle: "{{duration}} ms"
limit: 10
empty: Sin builds de Pages.
args:
  owner: jaminsmoke
  repo: PersonalBar
```
