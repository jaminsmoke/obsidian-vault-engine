---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_CHECK_SUITE"
nombre: "Datos de una suite de comprobaciones"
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
  - "Datos de una suite de comprobaciones"
---

# Datos de una suite de comprobaciones

Tool `GITHUB_GET_CHECK_SUITE` · lectura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_CHECK_SUITE`
- **Familia**: Checks y estado
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: Una suite de `amazon-q-developer` puede estar `queued` sin comprobaciones todavía, mientras las de Actions ya han terminado.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_CHECK_SUITE
label: Datos de una suite de comprobaciones
refresh: manual
props:
  - path: id
    label: "Id"
  - path: status
    label: "Estado"
  - path: conclusion
    label: "Conclusión"
  - path: app.slug
    label: "App"
  - path: head_branch
    label: "Rama"
args:
  owner: jaminsmoke
  repo: PersonalBar
  check_suite_id: 88890746213
```
