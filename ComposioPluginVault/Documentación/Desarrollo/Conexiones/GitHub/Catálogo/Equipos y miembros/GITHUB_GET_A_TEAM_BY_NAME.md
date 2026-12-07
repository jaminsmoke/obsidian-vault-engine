---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_TEAM_BY_NAME"
nombre: "Datos de un equipo"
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
estado: "parcial"
aliases:
  - "Datos de un equipo"
---

# Datos de un equipo

Tool `GITHUB_GET_A_TEAM_BY_NAME` · lectura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_A_TEAM_BY_NAME`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando existan datos; hoy la lectura no devuelve nada
- **Limitaciones**: La organización `SiberIA-Solutions` no tiene ningún equipo (0), así que el slug `core` no existe y la API responde 404.

Sin ejemplo: la organización no tiene equipos.
