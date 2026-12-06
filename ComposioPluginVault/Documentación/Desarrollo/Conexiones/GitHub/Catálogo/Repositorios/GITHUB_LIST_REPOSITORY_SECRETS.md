---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORY_SECRETS"
nombre: "List repository secrets"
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
  - "Secretos de Actions del repositorio"
---

# Secretos de Actions del repositorio

Tool `GITHUB_LIST_REPOSITORY_SECRETS` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORY_SECRETS`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Limitaciones**: No devuelve los valores; puede estar vacío.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_REPOSITORY_SECRETS
path: secrets
label: Secretos de Actions
limit: 10
empty: Sin secretos.
refresh: manual
columns:
  - label: Nombre
    path: name
  - label: Creado
    path: created_at
    format: relative
  - label: Actualizado
    path: updated_at
    format: relative
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  per_page: 10
```
