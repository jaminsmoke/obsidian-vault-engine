---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_GET_MEMBERSHIP_FOR_AUTHENTICATED_USER"
nombre: "Tu pertenencia (variante de organización)"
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
  - "Tu pertenencia (variante de organización)"
---

# Tu pertenencia (variante de organización)

Tool `GITHUB_ORGS_GET_MEMBERSHIP_FOR_AUTHENTICATED_USER` · lectura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_GET_MEMBERSHIP_FOR_AUTHENTICATED_USER`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: Es la misma información que la versión de usuario, pero con el objeto en la raíz y el 302 tratado como éxito.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_ORGS_GET_MEMBERSHIP_FOR_AUTHENTICATED_USER
label: Tu pertenencia (variante de organización)
refresh: manual
props:
  - path: organization.login
    label: "Organización"
  - path: state
    label: "Estado"
  - path: role
    label: "Rol"
  - path: direct_membership
    label: "Pertenencia directa"
args:
  org: "SiberIA-Solutions"
```
