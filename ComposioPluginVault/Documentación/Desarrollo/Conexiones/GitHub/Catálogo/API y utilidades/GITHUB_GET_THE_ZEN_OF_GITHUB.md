---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_THE_ZEN_OF_GITHUB"
nombre: "Zen de GitHub"
familia: "API y utilidades"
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
  - "Zen de GitHub"
---

# Zen de GitHub

Tool `GITHUB_GET_THE_ZEN_OF_GITHUB` · lectura · API y utilidades.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_THE_ZEN_OF_GITHUB`
- **Familia**: API y utilidades
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: Es una frase aleatoria distinta en cada llamada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_THE_ZEN_OF_GITHUB
label: Zen de GitHub
refresh: manual
props:
  - path: details
    label: "Frase"
```
