---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_GET_MEMBERSHIP_FOR_USER"
nombre: "Pertenencia de una cuenta (variante de organización)"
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
  - "Pertenencia de una cuenta (variante de organización)"
---

# Pertenencia de una cuenta (variante de organización)

Tool `GITHUB_ORGS_GET_MEMBERSHIP_FOR_USER` · lectura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_GET_MEMBERSHIP_FOR_USER`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: Mismo objeto que `GITHUB_GET_ORGANIZATION_MEMBERSHIP_FOR_USER`, sin envolver en `membership`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_ORGS_GET_MEMBERSHIP_FOR_USER
label: Pertenencia de una cuenta (variante de organización)
refresh: manual
props:
  - path: organization.login
    label: "Organización"
  - path: state
    label: "Estado"
  - path: role
    label: "Rol"
args:
  org: "SiberIA-Solutions"
  username: "jaminsmoke"
```
