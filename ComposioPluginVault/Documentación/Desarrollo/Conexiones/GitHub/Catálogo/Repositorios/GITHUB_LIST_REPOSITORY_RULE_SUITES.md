---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORY_RULE_SUITES"
nombre: "List repository rule suites"
familia: "Repositorios"
tipo: "lectura"
bloque_recomendado:
  - table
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
  - "Rule suites del repositorio"
---

# Rule suites del repositorio

Tool `GITHUB_LIST_REPOSITORY_RULE_SUITES` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORY_RULE_SUITES`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Limitaciones**: Puede estar vacío si no hay evaluaciones.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_REPOSITORY_RULE_SUITES
path: details
label: Rule suites
limit: 10
empty: Sin rule suites.
refresh: manual
columns:
  - label: ID
    path: id
    format: text
  - label: Estado
    path: status
  - label: Resultado
    path: result
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  per_page: 10
```
