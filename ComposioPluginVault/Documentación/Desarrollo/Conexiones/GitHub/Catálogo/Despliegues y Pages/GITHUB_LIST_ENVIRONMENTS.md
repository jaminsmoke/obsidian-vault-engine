---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_ENVIRONMENTS"
nombre: "Entornos del repositorio"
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
  - "Entornos del repositorio"
---

# Entornos del repositorio

Tool `GITHUB_LIST_ENVIRONMENTS` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_ENVIRONMENTS`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list` con los datos de la respuesta
- **Limitaciones**: `PersonalBar` solo declara el entorno `github-pages`, creado por Pages.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: list
tool: GITHUB_LIST_ENVIRONMENTS
path: environments
label: Entornos del repositorio
item: "{{name}}"
subtitle: "Creado {{created_at}}"
limit: 10
empty: Sin entornos.
args:
  owner: jaminsmoke
  repo: PersonalBar
```
