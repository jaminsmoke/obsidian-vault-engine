---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER"
nombre: "List repositories for the authenticated user"
familia: "Usuarios y perfil"
tipo: "lectura"
bloque_recomendado:
  - list
  - chart
bloque_compatible:
  - value
  - list
  - table
  - chart
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - timeline
estado: "completado"
aliases:
  - "Repositorios"
---

# Repositorios

Tool `GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Repositorios
- **Bloques compatibles**: `list`, `table`, `chart`, `value` con `format: list`, `button`, `actions`
- **Recomendado**: `list` con `item`, `subtitle` y `link`; `chart` para las estrellas
- **Limitaciones**: Devuelve la lista en `repositories`; `list`/`table` exigen un array en `path`. No necesita `args`; el inline no admite listas con enlace, para eso usa `list`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.


Repositorios de GitHub:

```composio
type: list
tool: GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER
path: repositories
label: Repositorios
item: "{{full_name}}"
subtitle: "{{description}}"
link: "{{html_url}}"
limit: 10
refresh: manual
```

## Estrellas por repo

El mismo array, en gráfico de barras con [[Gráficos]]:

```composio
type: chart
tool: GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER
path: repositories
labelPath: full_name
valuePath: stargazers_count
label: Estrellas por repo
limit: 10
refresh: manual
```

## Ejemplo compatible

Acción alternativa para la misma tool.

```composio
type: actions
label: Acción compatible
description: Ejecuta la tool desde un botón.
buttons:
  - label: Ejecutar
    tool: GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER
    result: notice
```
