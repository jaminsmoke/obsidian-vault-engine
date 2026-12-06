---
tags:
  - composio
  - herramientas
  - github
---

# Búsqueda

Parte de [[GitHub]].

## Búsqueda fija

```composio
type: list
tool: GITHUB_SEARCH_REPOSITORIES
path: items
label: Obsidian
item: "{{full_name}} ★{{stargazers_count}}"
subtitle: "{{language}} · {{description}}"
link: "{{html_url}}"
limit: 5
empty: Sin resultados.
refresh: manual
args:
  q: obsidian
  sort: stars
  per_page: 5
```

## Búsqueda escrita

```composio
type: form
tool: GITHUB_SEARCH_REPOSITORIES
label: Buscar repositorios
submit: Buscar
description: Escribe la consulta; el resultado sale como JSON con los 3 primeros.
fields:
  - key: q
    label: Consulta
    placeholder: obsidian plugin
    required: true
  - key: sort
    label: Orden
    type: select
    options:
      - stars
      - forks
      - updated
args:
  per_page: 3
```
