---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_AUTHENTICATED_USER_ORGANIZATION_MEMBERSHIP"
nombre: "Tu pertenencia a una organización"
familia: "Equipos y miembros"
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
estado: "completado"
aliases:
  - "Tu pertenencia a una organización"
---

# Tu pertenencia a una organización

Tool `GITHUB_GET_AUTHENTICATED_USER_ORGANIZATION_MEMBERSHIP` · lectura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_AUTHENTICATED_USER_ORGANIZATION_MEMBERSHIP`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: `direct_membership` distingue la pertenencia directa de la heredada por un equipo de empresa.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_AUTHENTICATED_USER_ORGANIZATION_MEMBERSHIP
label: Tu pertenencia a una organización
refresh: manual
props:
  - path: membership.organization.login
    label: "Organización"
  - path: membership.state
    label: "Estado"
  - path: membership.role
    label: "Rol"
  - path: membership.direct_membership
    label: "Pertenencia directa"
args:
  org: "SiberIA-Solutions"
```
