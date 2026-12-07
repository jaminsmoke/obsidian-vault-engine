---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_CHECK_RUN"
nombre: "Datos de una comprobación"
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
  - "Datos de una comprobación"
---

# Datos de una comprobación

Tool `GITHUB_GET_CHECK_RUN` · lectura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_CHECK_RUN`
- **Familia**: Checks y estado
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: El `check_run_id` es el número largo de la comprobación, no el de la ejecución del workflow.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_CHECK_RUN
label: Datos de una comprobación
refresh: manual
props:
  - path: id
    label: "Id"
  - path: name
    label: "Nombre"
  - path: status
    label: "Estado"
  - path: conclusion
    label: "Conclusión"
  - path: app.slug
    label: "App"
args:
  owner: jaminsmoke
  repo: PersonalBar
  check_run_id: 146378289226
```
