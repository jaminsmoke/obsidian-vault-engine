---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_ENTERPRISE_MEMBER_INVITATION"
nombre: "Invitación de miembro de una empresa"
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
  - "Invitación de miembro de una empresa"
---

# Invitación de miembro de una empresa

Tool `GITHUB_GET_ENTERPRISE_MEMBER_INVITATION` · lectura · Colaboradores e invitaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_ENTERPRISE_MEMBER_INVITATION`
- **Familia**: Colaboradores e invitaciones
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta pertenezca a una empresa con invitaciones
- **Limitaciones**: Devuelve `data: {}` con `result_type: completed` para `enterprise_slug: jaminsmoke`, sin error ni mensaje. La cuenta no pertenece a ninguna empresa y el resto de tools de empresa fallan por falta de `read:enterprise`, así que no hay invitación que devolver.

Consulta el estado de la invitación de una persona a una empresa de GitHub Enterprise.

Sin ejemplo: no existe la empresa consultada y la tool responde con un objeto vacío.

