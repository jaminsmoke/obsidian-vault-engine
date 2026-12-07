---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_CHECK_RUNS_IN_A_CHECK_SUITE"
nombre: "Comprobaciones de una suite"
familia: "Checks y estado"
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
  - "Comprobaciones de una suite"
---

# Comprobaciones de una suite

Tool `GITHUB_LIST_CHECK_RUNS_IN_A_CHECK_SUITE` · lectura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_CHECK_RUNS_IN_A_CHECK_SUITE`
- **Familia**: Checks y estado
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: La suite `88890746213` está en cola, así que `total_count` es 0 y la lista viene vacía.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_LIST_CHECK_RUNS_IN_A_CHECK_SUITE
label: Comprobaciones de una suite
refresh: manual
props:
  - path: total_count
    label: "Comprobaciones"
args:
  owner: jaminsmoke
  repo: PersonalBar
  check_suite_id: 88890746213
```
