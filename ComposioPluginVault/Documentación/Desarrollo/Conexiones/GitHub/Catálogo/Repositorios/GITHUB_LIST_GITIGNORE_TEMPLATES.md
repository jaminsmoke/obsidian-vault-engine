---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_GITIGNORE_TEMPLATES"
nombre: "Get all gitignore templates"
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
  - "Plantillas .gitignore disponibles"
---

# Plantillas .gitignore disponibles

Tool `GITHUB_LIST_GITIGNORE_TEMPLATES` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_GITIGNORE_TEMPLATES`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `value`
- **Limitaciones**: Solo devuelve nombres; usa la tool de plantilla para ver el contenido.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: value
tool: GITHUB_LIST_GITIGNORE_TEMPLATES
path: templates
label: Plantillas .gitignore
format: list
limit: 20
```
