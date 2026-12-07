---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPO_SECRETS_WITHOUT_VALUES"
nombre: "Secretos de Codespaces de un repositorio"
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
  - "Secretos de Codespaces de un repositorio"
---

# Secretos de Codespaces de un repositorio

Tool `GITHUB_LIST_REPO_SECRETS_WITHOUT_VALUES` · lectura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPO_SECRETS_WITHOUT_VALUES`
- **Familia**: Codespaces
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con el total de secretos
- **Limitaciones**: El repositorio no tiene secretos de Codespaces, así que `secrets` llega vacío con `total_count: 0`. La tool nunca devuelve los valores, solo nombres y fechas de creación y actualización.

> [!note] Respuesta verificada
> El repositorio no tiene secretos de Codespaces, así que secrets llega vacío con total_count: 0.

Lista los nombres y fechas de los secretos de Codespaces del repositorio, sin sus valores.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_LIST_REPO_SECRETS_WITHOUT_VALUES
label: Secretos de Codespaces del repositorio
refresh: manual
props:
  - path: total_count
    label: Total
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```
