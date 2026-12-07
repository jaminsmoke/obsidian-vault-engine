---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_TEAM_REPOSITORIES"
nombre: "Repositorios de un equipo"
familia: "Equipos y miembros"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Repositorios de un equipo"
---

# Repositorios de un equipo

Tool `GITHUB_LIST_TEAM_REPOSITORIES` · lectura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_TEAM_REPOSITORIES`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: Cuando el equipo no existe, la tool no falla: devuelve `has_access: false` con un mensaje explicativo.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_LIST_TEAM_REPOSITORIES
label: Repositorios de un equipo
refresh: manual
props:
  - path: has_access
    label: "¿Tiene acceso?"
  - path: message
    label: "Mensaje"
args:
  org: "SiberIA-Solutions"
  team_slug: "core"
```
