---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENTS_GET_REPO_VARIABLE"
nombre: "Variable de agente del repositorio"
familia: "Agentes y automatizaciones"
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
  - "Variable de agente del repositorio"
---

# Variable de agente del repositorio

Tool `GITHUB_AGENTS_GET_REPO_VARIABLE` · lectura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENTS_GET_REPO_VARIABLE`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga acceso; hoy la lectura está bloqueada o vacía
- **Limitaciones**: Devuelve 404: el repositorio no tiene variables de agente.

Sin ejemplo: la variable indicada no existe.
