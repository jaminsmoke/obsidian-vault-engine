---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_OCTOCAT"
nombre: "Octocat"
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
  - "Octocat"
---

# Octocat

Tool `GITHUB_GET_OCTOCAT` · lectura · API y utilidades.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_OCTOCAT`
- **Familia**: API y utilidades
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: Devuelve el dibujo en ASCII dentro de `details`; con `s` se cambia la frase.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_OCTOCAT
label: Octocat
refresh: manual
props:
  - path: details
    label: "Octocat"
```
