---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_ENVIRONMENT_SECRETS"
nombre: "Secretos de un entorno"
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
  - "Secretos de un entorno"
---

# Secretos de un entorno

Tool `GITHUB_LIST_ENVIRONMENT_SECRETS` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_ENVIRONMENT_SECRETS`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: El entorno no tiene secretos: `total_count` es 0 y la lista viene vacía.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_LIST_ENVIRONMENT_SECRETS
label: Secretos de un entorno
refresh: manual
props:
  - path: total_count
    label: "Secretos"
args:
  owner: jaminsmoke
  repo: PersonalBar
```
