---
tags:
  - composio
  - github-tool
slug: "GITHUB_CHECK_IF_USER_IS_BLOCKED_BY_ORGANIZATION"
nombre: "Comprobar si la organización bloquea a una cuenta"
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
  - "Comprobar si la organización bloquea a una cuenta"
---

# Comprobar si la organización bloquea a una cuenta

Tool `GITHUB_CHECK_IF_USER_IS_BLOCKED_BY_ORGANIZATION` · lectura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CHECK_IF_USER_IS_BLOCKED_BY_ORGANIZATION`
- **Familia**: Checks y estado
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: El bloqueo se consulta sobre la organización, no sobre un repositorio concreto.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_CHECK_IF_USER_IS_BLOCKED_BY_ORGANIZATION
label: Comprobar si la organización bloquea a una cuenta
refresh: manual
props:
  - path: is_blocked
    label: "¿Está bloqueada?"
  - path: message
    label: "Mensaje"
args:
  org: "SiberIA-Solutions"
  username: "jaminsmoke"
```
