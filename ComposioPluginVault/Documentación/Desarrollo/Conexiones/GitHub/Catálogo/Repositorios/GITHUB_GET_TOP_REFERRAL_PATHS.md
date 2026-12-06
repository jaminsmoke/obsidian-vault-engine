---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_TOP_REFERRAL_PATHS"
nombre: "Get top referral paths"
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
  - "Rutas de referencia principales"
---

# Rutas de referencia principales

Tool `GITHUB_GET_TOP_REFERRAL_PATHS` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_TOP_REFERRAL_PATHS`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Limitaciones**: Puede estar vacío si no hay referencias registradas.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_GET_TOP_REFERRAL_PATHS
path: paths
label: Rutas de referencia
limit: 10
empty: Sin referencias registradas.
refresh: manual
columns:
  - label: Ruta
    path: path
  - label: Vistas
    path: count
    format: number
  - label: Únicas
    path: uniques
    format: number
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```
