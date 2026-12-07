---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_TEAM_MEMBERSHIP_FOR_A_USER"
nombre: "Pertenencia de una cuenta a un equipo"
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
  - "Pertenencia de una cuenta a un equipo"
---

# Pertenencia de una cuenta a un equipo

Tool `GITHUB_GET_TEAM_MEMBERSHIP_FOR_A_USER` · lectura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_TEAM_MEMBERSHIP_FOR_A_USER`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando existan datos; hoy la lectura no devuelve nada
- **Limitaciones**: La organización `SiberIA-Solutions` no tiene ningún equipo (0), así que el slug `core` no existe y la API responde 404. La tool devuelve un «Not Found» en texto, sin cuerpo JSON.

Sin ejemplo: el equipo no existe.
