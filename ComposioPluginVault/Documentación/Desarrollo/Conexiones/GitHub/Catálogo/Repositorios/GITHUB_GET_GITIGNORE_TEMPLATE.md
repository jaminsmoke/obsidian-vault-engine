---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_GITIGNORE_TEMPLATE"
nombre: "Get a gitignore template"
familia: "Repositorios"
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
  - "Plantilla .gitignore"
---

# Plantilla .gitignore

Tool `GITHUB_GET_GITIGNORE_TEMPLATE` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_GITIGNORE_TEMPLATE`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `value`
- **Limitaciones**: El nombre debe coincidir con una plantilla de GitHub, por ejemplo `Node`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: value
tool: GITHUB_GET_GITIGNORE_TEMPLATE
path: name
label: Plantilla
args:
  name: Node
```
