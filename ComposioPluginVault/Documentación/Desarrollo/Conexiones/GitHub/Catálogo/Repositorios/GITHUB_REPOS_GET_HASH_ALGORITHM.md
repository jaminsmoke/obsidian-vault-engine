---
tags:
  - composio
  - github-tool
slug: "GITHUB_REPOS_GET_HASH_ALGORITHM"
nombre: "Get the hash algorithm for a repository"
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
  - "Algoritmo de hash del repositorio"
---

# Algoritmo de hash del repositorio

Tool `GITHUB_REPOS_GET_HASH_ALGORITHM` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REPOS_GET_HASH_ALGORITHM`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `value`
- **Limitaciones**: Puede ser `sha1` o `sha256` según la configuración.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: value
tool: GITHUB_REPOS_GET_HASH_ALGORITHM
path: hash_algorithm
label: Algoritmo de hash
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```
