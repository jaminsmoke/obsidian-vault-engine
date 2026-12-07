---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_AN_ENVIRONMENT"
nombre: "Datos de un entorno"
familia: "Despliegues y Pages"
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
  - "Datos de un entorno"
---

# Datos de un entorno

Tool `GITHUB_GET_AN_ENVIRONMENT` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_AN_ENVIRONMENT`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: `protection_rules` trae la política de rama junto al resto de reglas.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_AN_ENVIRONMENT
label: Datos de un entorno
refresh: manual
props:
  - path: name
    label: "Entorno"
  - path: can_admins_bypass
    label: "Los admins pueden saltárselo"
  - path: created_at
    label: "Creado"
  - path: deployment_branch_policy.custom_branch_policies
    label: "Ramas personalizadas"
  - path: deployment_branch_policy.protected_branches
    label: "Solo ramas protegidas"
args:
  owner: jaminsmoke
  repo: PersonalBar
```
