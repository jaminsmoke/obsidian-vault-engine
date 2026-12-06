---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_TOP_REFERRAL_SOURCES"
nombre: "Get top referral sources"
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
  - "Fuentes de referencia principales"
---

# Fuentes de referencia principales

Tool `GITHUB_GET_TOP_REFERRAL_SOURCES` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_TOP_REFERRAL_SOURCES`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Limitaciones**: Puede estar vacío si no hay referencias registradas.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_GET_TOP_REFERRAL_SOURCES
path: sources
label: Fuentes de referencia
limit: 10
empty: Sin referencias registradas.
refresh: manual
columns:
  - label: Fuente
    path: referrer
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
