---
tags:
  - composio
  - github-tool
slug: "GITHUB_REPOS_GET_REPO_RULESET_HISTORY"
nombre: "Historial de un ruleset"
familia: "Repositorios"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - form
  - actions
  - button
  - value
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Historial de un ruleset"
---

# Historial de un ruleset

Tool `GITHUB_REPOS_GET_REPO_RULESET_HISTORY` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REPOS_GET_REPO_RULESET_HISTORY`
- **Familia**: Repositorios
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Solo aparecen los cambios hechos desde que existe el ruleset; el `version_id` que devuelve es el que hay que usar en la tool de versión.

Lista las versiones por las que ha pasado un ruleset.

> [!note] Respuesta verificada
> En el ruleset `28924689` devuelve `{ "details": [{ "actor": { "id": 80690017, "type": "User" }, "updated_at": "2026-12-07T11:02:39.753+01:00", "version_id": 61424275 }] }`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REPOS_GET_REPO_RULESET_HISTORY
label: Historial de un ruleset
description: Lista las versiones por las que ha pasado un ruleset.
submit: Ver historial
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "obsidian-composio-tools"
  - key: ruleset_id
    label: "Id del ruleset"
    required: true
    placeholder: "28924689"
```
