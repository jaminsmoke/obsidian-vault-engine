---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENTS_LIST_REPO_SECRETS"
nombre: "Secretos de agente del repositorio"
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
  - "Secretos de agente del repositorio"
---

# Secretos de agente del repositorio

Tool `GITHUB_AGENTS_LIST_REPO_SECRETS` · lectura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENTS_LIST_REPO_SECRETS`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga acceso; hoy la lectura está bloqueada o vacía
- **Limitaciones**: Responde `total_count: 0` y `secrets: []`. La llamada responde con la lista vacía (0 secretos): la cuenta no tiene elementos y sin ellos no se puede validar la plantilla del bloque.

Sin ejemplo: el repositorio no tiene secretos de agente.
