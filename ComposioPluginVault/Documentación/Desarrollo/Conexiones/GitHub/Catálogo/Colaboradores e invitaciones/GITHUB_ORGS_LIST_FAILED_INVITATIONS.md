---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_LIST_FAILED_INVITATIONS"
nombre: "Invitaciones fallidas de una organización"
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
  - "Invitaciones fallidas de una organización"
---

# Invitaciones fallidas de una organización

Tool `GITHUB_ORGS_LIST_FAILED_INVITATIONS` · lectura · Colaboradores e invitaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_LIST_FAILED_INVITATIONS`
- **Familia**: Colaboradores e invitaciones
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con la primera invitación fallida cuando exista
- **Limitaciones**: `SiberIA-Solutions` devuelve `details: []`: no hay invitaciones fallidas registradas.

Lista las invitaciones que GitHub no pudo entregar, normalmente por un correo inválido o un rebote.

Sin ejemplo: la organización no registra invitaciones fallidas.

