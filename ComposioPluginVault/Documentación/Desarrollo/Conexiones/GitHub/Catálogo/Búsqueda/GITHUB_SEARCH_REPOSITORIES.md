---
tags:
  - composio
  - github-tool
slug: "GITHUB_SEARCH_REPOSITORIES"
nombre: "Search repositories"
familia: "Búsqueda"
tipo: "lectura"
bloque_recomendado:
  - list
  - form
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
  - "Búsqueda"
---

# Búsqueda

Tool `GITHUB_SEARCH_REPOSITORIES` · lectura · Búsqueda.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SEARCH_REPOSITORIES`
- **Familia**: Actividad
- **Bloques compatibles**: `list`, `table`, `form`, `button`, `actions`
- **Recomendado**: `list` para resultados fijos y `form` cuando la consulta se escribe
- **Limitaciones**: `q` es obligatorio y va en `args` o en el formulario. El `form` de lectura devuelve JSON; para una lista formateada, usa `list` con `args`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.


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

## Ejemplo compatible

Acción alternativa para la misma tool.

```composio
type: actions
label: Acción compatible
description: Ejecuta la tool desde un botón.
buttons:
- label: Ejecutar
  tool: GITHUB_SEARCH_REPOSITORIES
  result: notice
  args:
    q: obsidian
    sort: stars
    per_page: 5
```
