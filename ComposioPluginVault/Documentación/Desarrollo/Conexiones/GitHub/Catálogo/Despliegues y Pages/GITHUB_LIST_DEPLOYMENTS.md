---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_DEPLOYMENTS"
nombre: "Despliegues del repositorio"
familia: "Despliegues y Pages"
tipo: "lectura"
bloque_recomendado:
  - list
bloque_compatible:
  - list
  - value
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Despliegues del repositorio"
---

# Despliegues del repositorio

Tool `GITHUB_LIST_DEPLOYMENTS` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_DEPLOYMENTS`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list` con los datos de la respuesta
- **Limitaciones**: Los 13 despliegues son los publicados por Pages desde `gh-pages`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: list
tool: GITHUB_LIST_DEPLOYMENTS
path: deployments
label: Despliegues del repositorio
item: "{{ref}} · {{environment}}"
subtitle: "{{task}} · {{sha}}"
limit: 10
empty: Sin despliegues.
args:
  owner: jaminsmoke
  repo: PersonalBar
```
