---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORY_TOPICS"
nombre: "Get all repository topics"
familia: "Contenido y archivos"
tipo: "lectura"
bloque_recomendado:
  - list
bloque_compatible:
  - list
  - table
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Topics de un repositorio"
---

# Topics de un repositorio

Tool `GITHUB_LIST_REPOSITORY_TOPICS` · lectura · Contenido y archivos.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORY_TOPICS`
- **Familia**: Contenido y archivos
- **Bloques compatibles**: `list`, `table`, `value`, `form`
- **Recomendado**: `list` con los nombres en `names`
- **Limitaciones**: Solo lee. `names` es una lista de cadenas; no hay objetos con enlaces por topic.

```composio
type: list
tool: GITHUB_LIST_REPOSITORY_TOPICS
path: names
label: Topics del repositorio
limit: 30
empty: Sin topics.
refresh: manual
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  per_page: 30
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_REPOSITORY_TOPICS
label: Topics de un repositorio
submit: Consultar
fields:
- key: per_page
  label: Resultados
  type: number
  default: 30
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```
