---
tags:
  - composio
  - github-tool
slug: "GITHUB_CHECK_IF_USER_CAN_BE_ASSIGNED"
nombre: "Comprobar si una cuenta puede ser asignada"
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
  - "Comprobar si una cuenta puede ser asignada"
---

# Comprobar si una cuenta puede ser asignada

Tool `GITHUB_CHECK_IF_USER_CAN_BE_ASSIGNED` · lectura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CHECK_IF_USER_CAN_BE_ASSIGNED`
- **Familia**: Checks y estado
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: El endpoint responde 204 sin cuerpo, así que la tool devuelve un texto fijo de éxito.

> [!note] Respuesta verificada
> El endpoint responde 204 sin cuerpo, así que la tool devuelve un texto fijo de éxito.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_CHECK_IF_USER_CAN_BE_ASSIGNED
label: Comprobar si una cuenta puede ser asignada
refresh: manual
props:
  - path: details
    label: "Respuesta"
args:
  owner: jaminsmoke
  repo: PersonalBar
  assignee: "jaminsmoke"
```
