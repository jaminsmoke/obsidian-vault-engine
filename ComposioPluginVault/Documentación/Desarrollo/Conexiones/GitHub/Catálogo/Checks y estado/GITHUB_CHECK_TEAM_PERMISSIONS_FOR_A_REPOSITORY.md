---
tags:
  - composio
  - github-tool
slug: "GITHUB_CHECK_TEAM_PERMISSIONS_FOR_A_REPOSITORY"
nombre: "Permisos de un equipo en un repositorio"
familia: "Checks y estado"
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
estado: "parcial"
aliases:
  - "Permisos de un equipo en un repositorio"
---

# Permisos de un equipo en un repositorio

Tool `GITHUB_CHECK_TEAM_PERMISSIONS_FOR_A_REPOSITORY` · lectura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CHECK_TEAM_PERMISSIONS_FOR_A_REPOSITORY`
- **Familia**: Checks y estado
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando existan datos; hoy la lectura no devuelve nada
- **Limitaciones**: Devuelve «Team does not have permission for this repository, or the team/repository does not exist»: el equipo `core` no existe en `SiberIA-Solutions`.

Sin ejemplo: el equipo indicado no existe en la organización.
