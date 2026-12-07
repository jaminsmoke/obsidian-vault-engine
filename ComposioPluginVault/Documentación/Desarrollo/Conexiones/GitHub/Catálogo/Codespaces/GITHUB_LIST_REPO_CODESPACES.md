---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPO_CODESPACES"
nombre: "Codespaces de un repositorio"
familia: "Codespaces"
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
  - "Codespaces de un repositorio"
---

# Codespaces de un repositorio

Tool `GITHUB_LIST_REPO_CODESPACES` · lectura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPO_CODESPACES`
- **Familia**: Codespaces
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con el total de codespaces del repositorio
- **Limitaciones**: El repositorio no tiene codespaces, así que `codespaces` llega vacío con `total_count: 0`; el total es el dato real de la respuesta.

Lista los codespaces abiertos sobre un repositorio concreto.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_LIST_REPO_CODESPACES
label: Codespaces de un repositorio
refresh: manual
props:
  - path: total_count
    label: Total
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```
