---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_PUBLIC_REPOSITORIES"
nombre: "List public repositories"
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
  - "Repositorios públicos"
---

# Repositorios públicos

Tool `GITHUB_LIST_PUBLIC_REPOSITORIES` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_PUBLIC_REPOSITORIES`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Limitaciones**: Es un listado global; usa `since` para paginar por identificador.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_PUBLIC_REPOSITORIES
path: repositories
label: Repositorios públicos
link: "{{html_url}}"
limit: 10
empty: Sin repositorios.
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
  - label: Actualizado
    path: updated_at
    format: relative
```
