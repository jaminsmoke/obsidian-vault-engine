---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_CHECK_RUNS_FOR_A_REF"
nombre: "Comprobaciones de una referencia"
familia: "Checks y estado"
tipo: "lectura"
bloque_recomendado:
  - list
bloque_compatible:
  - list
  - value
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
  - "Comprobaciones de una referencia"
---

# Comprobaciones de una referencia

Tool `GITHUB_LIST_CHECK_RUNS_FOR_A_REF` · lectura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_CHECK_RUNS_FOR_A_REF`
- **Familia**: Checks y estado
- **Bloques compatibles**: `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list` con los datos de la respuesta
- **Limitaciones**: La referencia puede ser un SHA, una rama o un tag; el commit `aeed19e` de `PersonalBar` tiene 50 comprobaciones.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: list
tool: GITHUB_LIST_CHECK_RUNS_FOR_A_REF
path: check_runs
label: Comprobaciones de una referencia
item: "{{name}}"
subtitle: "{{status}} · {{conclusion}}"
limit: 10
empty: Sin comprobaciones para esa referencia.
args:
  owner: jaminsmoke
  repo: PersonalBar
  ref: "aeed19e379a1369569a52e74471f00bbef605950"
```
