---
tags:
  - composio
  - github-tool
slug: "GITHUB_CHECK_IF_USER_FOLLOWS_ANOTHER_USER"
nombre: "Comprobar si una cuenta sigue a otra"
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
  - "Comprobar si una cuenta sigue a otra"
---

# Comprobar si una cuenta sigue a otra

Tool `GITHUB_CHECK_IF_USER_FOLLOWS_ANOTHER_USER` · lectura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CHECK_IF_USER_FOLLOWS_ANOTHER_USER`
- **Familia**: Checks y estado
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: Solo devuelve el código HTTP: 204 significa que sí la sigue y 404 que no.

> [!note] Respuesta verificada
> Solo devuelve el código HTTP: 204 significa que sí la sigue y 404 que no.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_CHECK_IF_USER_FOLLOWS_ANOTHER_USER
label: Comprobar si una cuenta sigue a otra
refresh: manual
props:
  - path: status_code
    label: "Código HTTP"
args:
  username: "jaminsmoke"
  target_user: "octocat"
```
