---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_ORGANIZATION_MEMBERSHIP_FOR_USER"
nombre: "Pertenencia de una cuenta a la organización"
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
  - "Pertenencia de una cuenta a la organización"
---

# Pertenencia de una cuenta a la organización

Tool `GITHUB_GET_ORGANIZATION_MEMBERSHIP_FOR_USER` · lectura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_ORGANIZATION_MEMBERSHIP_FOR_USER`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: Devuelve el rol real de la cuenta (`admin`) y su estado (`active`).

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_ORGANIZATION_MEMBERSHIP_FOR_USER
label: Pertenencia de una cuenta a la organización
refresh: manual
props:
  - path: membership.organization.login
    label: "Organización"
  - path: membership.state
    label: "Estado"
  - path: membership.role
    label: "Rol"
args:
  org: "SiberIA-Solutions"
  username: "jaminsmoke"
```
