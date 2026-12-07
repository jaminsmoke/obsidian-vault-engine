---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_ENVIRONMENT_CUSTOM_DEPLOYMENT_RULES"
nombre: "Reglas personalizadas de un entorno"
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
  - "Reglas personalizadas de un entorno"
---

# Reglas personalizadas de un entorno

Tool `GITHUB_LIST_ENVIRONMENT_CUSTOM_DEPLOYMENT_RULES` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_ENVIRONMENT_CUSTOM_DEPLOYMENT_RULES`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: Sin apps de protección instaladas, `total_count` es 0 y la lista de integraciones viene vacía.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_LIST_ENVIRONMENT_CUSTOM_DEPLOYMENT_RULES
label: Reglas personalizadas de un entorno
refresh: manual
props:
  - path: total_count
    label: "Reglas personalizadas"
args:
  owner: jaminsmoke
  repo: PersonalBar
```
