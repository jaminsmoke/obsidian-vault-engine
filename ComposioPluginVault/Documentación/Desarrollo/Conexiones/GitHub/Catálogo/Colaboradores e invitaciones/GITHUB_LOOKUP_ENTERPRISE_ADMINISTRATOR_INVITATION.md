---
tags:
  - composio
  - github-tool
slug: "GITHUB_LOOKUP_ENTERPRISE_ADMINISTRATOR_INVITATION"
nombre: "Invitación de administrador de empresa"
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
  - "Invitación de administrador de empresa"
---

# Invitación de administrador de empresa

Tool `GITHUB_LOOKUP_ENTERPRISE_ADMINISTRATOR_INVITATION` · lectura · Colaboradores e invitaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LOOKUP_ENTERPRISE_ADMINISTRATOR_INVITATION`
- **Familia**: Colaboradores e invitaciones
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga `read:enterprise`
- **Limitaciones**: Falla en GraphQL: los campos `id`, `name` y `slug` exigen `read:enterprise` y el token solo tiene `codespace`, `gist`, `notifications`, `project`, `repo`, `user` y `workflow`.

Busca una invitación pendiente para administrar una empresa, indicando el rol (`OWNER`, `BILLING_MANAGER` o `UNAFFILIATED`).

Sin ejemplo: sin `read:enterprise` la consulta GraphQL no devuelve datos.

