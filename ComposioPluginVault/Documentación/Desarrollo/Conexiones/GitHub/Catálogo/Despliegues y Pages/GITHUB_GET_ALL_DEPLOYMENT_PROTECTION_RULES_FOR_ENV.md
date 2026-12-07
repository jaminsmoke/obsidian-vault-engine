---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_ALL_DEPLOYMENT_PROTECTION_RULES_FOR_ENV"
nombre: "Reglas de protección de un entorno"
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
  - "Reglas de protección de un entorno"
---

# Reglas de protección de un entorno

Tool `GITHUB_GET_ALL_DEPLOYMENT_PROTECTION_RULES_FOR_ENV` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_ALL_DEPLOYMENT_PROTECTION_RULES_FOR_ENV`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: El entorno `github-pages` solo tiene la regla de rama; las reglas personalizadas requieren una app con ese permiso, así que la lista llega vacía.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_ALL_DEPLOYMENT_PROTECTION_RULES_FOR_ENV
label: Reglas de protección de un entorno
refresh: manual
props:
  - path: total_count
    label: "Reglas personalizadas"
args:
  owner: jaminsmoke
  repo: PersonalBar
```
