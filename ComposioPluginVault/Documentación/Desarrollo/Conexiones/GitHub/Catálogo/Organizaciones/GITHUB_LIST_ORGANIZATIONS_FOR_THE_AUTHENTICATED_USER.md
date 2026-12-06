---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_ORGANIZATIONS_FOR_THE_AUTHENTICATED_USER"
nombre: "List organizations for the authenticated user"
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
  - "Org de mi cuenta"
---

# Org de mi cuenta

Tool `GITHUB_LIST_ORGANIZATIONS_FOR_THE_AUTHENTICATED_USER` · lectura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_ORGANIZATIONS_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Organizaciones
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con login y descripción
- **Limitaciones**: No necesita `args`. La lista va en `organizations` e incluye las membresías visibles para el token.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Tabla

```composio
type: table
tool: GITHUB_LIST_ORGANIZATIONS_FOR_THE_AUTHENTICATED_USER
path: organizations
label: Organizaciones de mi cuenta
link: "https://github.com/{{login}}"
limit: 10
empty: Sin organizaciones.
refresh: manual
columns:
  - label: Organización
    path: login
    link: true
  - label: Descripción
    path: description
args:
  per_page: 10
```
