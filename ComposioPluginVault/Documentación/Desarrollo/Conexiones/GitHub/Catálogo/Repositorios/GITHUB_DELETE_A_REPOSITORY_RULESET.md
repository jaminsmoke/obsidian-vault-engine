---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_A_REPOSITORY_RULESET"
nombre: "Delete a repository ruleset"
familia: "Repositorios"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Borrar un ruleset"
---

# Borrar un ruleset

Tool `GITHUB_DELETE_A_REPOSITORY_RULESET` · escritura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_A_REPOSITORY_RULESET`
- **Familia**: Repositorios
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Operación destructiva. Revisa los argumentos y usa un repositorio de prueba. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_DELETE_A_REPOSITORY_RULESET
label: Borrar un ruleset
submit: Ejecutar
description: Borra un ruleset del repositorio.
result: notice
fields:
- key: ruleset_id
  label: ID del ruleset
  type: number
  default: 1
  required: true
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. Operación destructiva. Revisa los argumentos y usa un repositorio de prueba. No se ejecutó durante la documentación.
