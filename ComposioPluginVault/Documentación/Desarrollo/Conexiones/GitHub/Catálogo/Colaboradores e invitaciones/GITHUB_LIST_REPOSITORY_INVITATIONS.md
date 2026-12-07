---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORY_INVITATIONS"
nombre: "Invitaciones de un repositorio"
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
  - "Invitaciones de un repositorio"
---

# Invitaciones de un repositorio

Tool `GITHUB_LIST_REPOSITORY_INVITATIONS` · lectura · Colaboradores e invitaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORY_INVITATIONS`
- **Familia**: Colaboradores e invitaciones
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con la primera invitación cuando exista
- **Limitaciones**: `PersonalBar` devuelve `details: []`: el repositorio no tiene invitaciones pendientes, y su único colaborador ya forma parte del repositorio.

Lista las invitaciones pendientes de un repositorio, con el invitado, el rol propuesto y quién la envió.

Sin ejemplo: el repositorio no tiene invitaciones pendientes.

