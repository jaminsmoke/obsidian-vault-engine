---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_DISCUSSION_COMMENT"
nombre: "Detalle de un comentario de discusión"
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
  - "Detalle de un comentario de discusión"
---

# Detalle de un comentario de discusión

Tool `GITHUB_GET_DISCUSSION_COMMENT` · lectura · Discusiones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_DISCUSSION_COMMENT`
- **Familia**: Discusiones
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `value` cuando la API devuelva datos
- **Limitaciones**: Llama a `/orgs/{org}/teams/{team_slug}/discussions`, el endpoint de discusiones de equipo que GitHub retiró; la propia descripción de la tool lo avisa: «The team discussions endpoint used by this action has been retired. Use GitHub Discussions instead». Con `SiberIA-Solutions` y `core` la API responde 404 antes de devolver nada, y la organización tampoco tiene ese equipo. No hay forma de completarla: las discusiones actuales de GitHub son otro recurso y no pasan por esta tool. La URL real fue `/orgs/SiberIA-Solutions/teams/core/discussions/1/comments/1`.

Lee un comentario concreto de una discusión de equipo por su número.

Sin ejemplo: el endpoint está retirado y la API responde 404.
