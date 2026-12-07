---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENTS_GET_REPO_SECRET"
nombre: "Secreto de agente del repositorio"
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
  - "Secreto de agente del repositorio"
---

# Secreto de agente del repositorio

Tool `GITHUB_AGENTS_GET_REPO_SECRET` · lectura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENTS_GET_REPO_SECRET`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga acceso; hoy la lectura está bloqueada o vacía
- **Limitaciones**: Devuelve 404: no hay ningún secreto de agente con ese nombre. Además, el valor nunca se devuelve, solo los metadatos (`name`, `created_at`, `updated_at`).

Sin ejemplo: el secreto indicado no existe.
