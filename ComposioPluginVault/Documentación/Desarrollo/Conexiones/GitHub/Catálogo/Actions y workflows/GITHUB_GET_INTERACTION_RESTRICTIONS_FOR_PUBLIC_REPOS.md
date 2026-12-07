---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_INTERACTION_RESTRICTIONS_FOR_PUBLIC_REPOS"
nombre: "Get interaction restrictions for public repositories"
familia: "Actions y workflows"
tipo: "lectura"
bloque_recomendado:
  - value
bloque_compatible:
  - value
  - list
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
  - "Restricciones en repos públicos"
---

# Restricciones de interacción (repos públicos)

Tool `GITHUB_GET_INTERACTION_RESTRICTIONS_FOR_PUBLIC_REPOS` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_INTERACTION_RESTRICTIONS_FOR_PUBLIC_REPOS`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `value` con el dato principal
- **Limitaciones**: No lleva argumentos. Sin restricciones activas GitHub responde 204 y la tool devuelve un objeto vacío, de modo que el bloque aparece sin texto.

> [!note] Respuesta verificada
> No lleva argumentos.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: value
tool: GITHUB_GET_INTERACTION_RESTRICTIONS_FOR_PUBLIC_REPOS
path: limit
label: Límite global
refresh: manual
```
