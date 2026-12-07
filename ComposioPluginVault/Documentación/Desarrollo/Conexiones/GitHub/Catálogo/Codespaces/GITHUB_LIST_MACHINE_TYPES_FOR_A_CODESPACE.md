---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_MACHINE_TYPES_FOR_A_CODESPACE"
nombre: "Tipos de máquina de un codespace"
familia: "Codespaces"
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
  - "Tipos de máquina de un codespace"
---

# Tipos de máquina de un codespace

Tool `GITHUB_LIST_MACHINE_TYPES_FOR_A_CODESPACE` · lectura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_MACHINE_TYPES_FOR_A_CODESPACE`
- **Familia**: Codespaces
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `list` cuando exista un codespace
- **Limitaciones**: Devuelve 404 porque no hay codespaces en la cuenta; el endpoint cuelga de `/user/codespaces/{nombre}/machines` y solo responde con un codespace real. El nombre del ejemplo es ficticio.

Lista los tipos de máquina disponibles para cambiar un codespace existente.

Sin ejemplo: no hay codespaces en la cuenta y la API responde 404.
