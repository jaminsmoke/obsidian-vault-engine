---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_ORGANIZATIONS_FOR_USER"
nombre: "List organizations for a user (public memberships)"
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
  - "Membresías públicas de un usuario"
---

# Membresías públicas de un usuario

Tool `GITHUB_LIST_ORGANIZATIONS_FOR_USER` · lectura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_ORGANIZATIONS_FOR_USER`
- **Familia**: Organizaciones
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con login y descripción
- **Limitaciones**: `username` es obligatorio. La lista va en `organizations`; devuelve solo membresías públicas y puede venir vacía.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Tabla

```composio
type: table
tool: GITHUB_LIST_ORGANIZATIONS_FOR_USER
path: organizations
label: Membresías públicas
link: "https://github.com/{{login}}"
limit: 10
empty: Sin membresías públicas.
refresh: manual
columns:
  - label: Organización
    path: login
    link: true
  - label: Descripción
    path: description
args:
  username: jaminsmoke
  per_page: 10
```
