---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_OUTSIDE_COLLABORATORS_FOR_AN_ORGANIZATION"
nombre: "Colaboradores externos de una organización"
familia: "Colaboradores e invitaciones"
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
  - "Colaboradores externos de una organización"
---

# Colaboradores externos de una organización

Tool `GITHUB_LIST_OUTSIDE_COLLABORATORS_FOR_AN_ORGANIZATION` · lectura · Colaboradores e invitaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_OUTSIDE_COLLABORATORS_FOR_AN_ORGANIZATION`
- **Familia**: Colaboradores e invitaciones
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la organización tenga colaboradores externos
- **Limitaciones**: `SiberIA-Solutions` devuelve `collaborators: []` y `GET_AN_ORGANIZATION` confirma `collaborators: 0`: la organización no tiene colaboradores externos, así que no hay elementos que mostrar.

Lista las personas que colaboran en repositorios de la organización sin pertenecer a ella, con filtro por estado de 2FA.

Sin ejemplo: la organización no tiene colaboradores externos y la API devuelve la lista vacía.

