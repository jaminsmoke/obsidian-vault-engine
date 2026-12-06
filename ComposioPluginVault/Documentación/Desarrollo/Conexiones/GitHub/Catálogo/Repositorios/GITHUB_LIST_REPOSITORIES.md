---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORIES"
nombre: "List repositories"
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
  - "Repositorios del usuario"
---

# Repositorios del usuario

Tool `GITHUB_LIST_REPOSITORIES` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORIES`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Limitaciones**: Incluye repositorios propios y de organizaciones según los permisos del token.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_REPOSITORIES
path: repositories
label: Mis repositorios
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
