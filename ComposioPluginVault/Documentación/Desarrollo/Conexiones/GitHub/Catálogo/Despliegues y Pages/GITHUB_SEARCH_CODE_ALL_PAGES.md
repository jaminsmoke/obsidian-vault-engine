---
tags:
  - composio
  - github-tool
slug: "GITHUB_SEARCH_CODE_ALL_PAGES"
nombre: "Buscar código en todas las páginas"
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
  - "Buscar código en todas las páginas"
---

# Buscar código en todas las páginas

Tool `GITHUB_SEARCH_CODE_ALL_PAGES` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SEARCH_CODE_ALL_PAGES`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list` con los datos de la respuesta
- **Limitaciones**: La búsqueda de código solo indexa repositorios públicos o donde la cuenta tiene acceso; `limit` recorta los resultados en el cliente.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: list
tool: GITHUB_SEARCH_CODE_ALL_PAGES
path: items
label: Buscar código en todas las páginas
item: "{{name}} · {{path}}"
subtitle: "{{repository.full_name}}"
limit: 5
empty: Sin coincidencias.
args:
  owner: jaminsmoke
  repo: PersonalBar
```
