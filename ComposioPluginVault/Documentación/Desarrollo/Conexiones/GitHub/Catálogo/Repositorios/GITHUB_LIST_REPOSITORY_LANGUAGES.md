---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORY_LANGUAGES"
nombre: "List repository languages"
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
  - "Lenguajes del repositorio"
---

# Lenguajes del repositorio

Tool `GITHUB_LIST_REPOSITORY_LANGUAGES` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORY_LANGUAGES`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `value`
- **Limitaciones**: Es un objeto de lenguaje a número de bytes, no un array.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: value
tool: GITHUB_LIST_REPOSITORY_LANGUAGES
path: languages
label: Lenguajes
format: json
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```
