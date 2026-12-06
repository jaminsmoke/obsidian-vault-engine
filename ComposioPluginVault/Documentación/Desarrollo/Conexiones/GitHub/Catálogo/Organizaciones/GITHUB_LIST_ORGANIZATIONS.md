---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_ORGANIZATIONS"
nombre: "List organizations"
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
  - "Mis organizaciones"
---

# Mis organizaciones

Tool `GITHUB_LIST_ORGANIZATIONS` · lectura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_ORGANIZATIONS`
- **Familia**: Organizaciones
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con login y descripción
- **Limitaciones**: La lista va en `details`. El objeto de organización trae `url` de la API; el enlace web se construye con `https://github.com/{{login}}`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Tabla

```composio
type: table
tool: GITHUB_LIST_ORGANIZATIONS
path: details
label: Mis organizaciones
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
