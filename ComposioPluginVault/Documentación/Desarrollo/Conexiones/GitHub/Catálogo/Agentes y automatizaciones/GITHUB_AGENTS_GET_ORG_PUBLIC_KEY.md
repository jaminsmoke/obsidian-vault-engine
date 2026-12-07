---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENTS_GET_ORG_PUBLIC_KEY"
nombre: "Clave pública de secretos de agente (organización)"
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
  - "Clave pública de secretos de agente (organización)"
---

# Clave pública de secretos de agente (organización)

Tool `GITHUB_AGENTS_GET_ORG_PUBLIC_KEY` · lectura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENTS_GET_ORG_PUBLIC_KEY`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga acceso; hoy la lectura está bloqueada o vacía
- **Limitaciones**: Devuelve 403 «You must be an org admin or have the actions secrets fine-grained permission».

Sin ejemplo: falta administración de la organización o permiso de secretos.
