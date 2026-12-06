---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORY_CONTRIBUTORS"
nombre: "List repository contributors"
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
  - "Contribuidores del repositorio"
---

# Contribuidores del repositorio

Tool `GITHUB_LIST_REPOSITORY_CONTRIBUTORS` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORY_CONTRIBUTORS`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Limitaciones**: Puede incluir contribuidores anónimos si se pide con `anon`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_REPOSITORY_CONTRIBUTORS
path: contributors
label: Contribuidores
link: "{{html_url}}"
limit: 10
empty: Sin contribuidores.
refresh: manual
columns:
  - label: Usuario
    path: login
    link: true
  - label: Contribuciones
    path: contributions
    format: number
  - label: Tipo
    path: type
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  per_page: 10
```
