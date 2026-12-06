---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_ORGANIZATION_REPOSITORIES"
nombre: "List organization repositories"
familia: "Organizaciones"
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
  - "Repositorios de una organización"
---

# Repositorios de una organización

Tool `GITHUB_LIST_ORGANIZATION_REPOSITORIES` · lectura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_ORGANIZATION_REPOSITORIES`
- **Familia**: Organizaciones
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con nombre, estrellas e idioma
- **Limitaciones**: `org` es obligatorio. La lista va en `details`; los repositorios privados solo aparecen con permisos suficientes.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Tabla

```composio
type: table
tool: GITHUB_LIST_ORGANIZATION_REPOSITORIES
path: details
label: Repositorios de la organización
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
    format: text
  - label: Lenguaje
    path: language
  - label: Actualizado
    path: updated_at
    format: relative
args:
  org: github
  per_page: 10
```
