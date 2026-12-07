---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_DISCUSSIONS"
nombre: "Listar discusiones de equipo"
familia: "Discusiones"
tipo: "lectura"
bloque_recomendado:
  - value
bloque_compatible:
  - value
  - fields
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
  - "Listar discusiones de equipo"
---

# Listar discusiones de equipo

Tool `GITHUB_LIST_DISCUSSIONS` · lectura · Discusiones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_DISCUSSIONS`
- **Familia**: Discusiones
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `value` cuando la API devuelva datos
- **Limitaciones**: Llama a `/orgs/{org}/teams/{team_slug}/discussions`, el endpoint de discusiones de equipo que GitHub retiró; la propia descripción de la tool lo avisa: «The team discussions endpoint used by this action has been retired. Use GitHub Discussions instead». Con `SiberIA-Solutions` y `core` la API responde 404 antes de devolver nada, y la organización tampoco tiene ese equipo. No hay forma de completarla: las discusiones actuales de GitHub son otro recurso y no pasan por esta tool. La URL real fue `/orgs/SiberIA-Solutions/teams/core/discussions?direction=desc&per_page=30&page=1`.

Lista las discusiones de un equipo de la organización.

Sin ejemplo: el endpoint está retirado y la API responde 404.
