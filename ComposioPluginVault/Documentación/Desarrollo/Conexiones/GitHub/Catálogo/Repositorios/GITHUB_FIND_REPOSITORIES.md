---
tags:
  - composio
  - github-tool
slug: "GITHUB_FIND_REPOSITORIES"
nombre: "Find Repositories"
familia: "Repositorios"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - value
  - list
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
  - "Buscar repositorios"
---

# Buscar repositorios

Tool `GITHUB_FIND_REPOSITORIES` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_FIND_REPOSITORIES`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Limitaciones**: La búsqueda devuelve los resultados en `items`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_FIND_REPOSITORIES
path: items
label: Repositorios encontrados
link: "{{html_url}}"
limit: 10
empty: Sin resultados.
refresh: manual
columns:
  - label: Repositorio
    path: full_name
    link: true
  - label: Estrellas
    path: stargazers_count
    format: number
  - label: Lenguaje
    path: language
args:
  query: obsidian composio
  per_page: 10
```
