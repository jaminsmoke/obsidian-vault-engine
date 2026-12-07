---
tags:
  - composio
  - github-tool
slug: "GITHUB_CHECK_PERSON_FOLLOWED_BY_AUTH_USER"
nombre: "Comprobar a quién sigues"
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
  - "Comprobar a quién sigues"
---

# Comprobar a quién sigues

Tool `GITHUB_CHECK_PERSON_FOLLOWED_BY_AUTH_USER` · lectura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CHECK_PERSON_FOLLOWED_BY_AUTH_USER`
- **Familia**: Checks y estado
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: Es la versión que redacta el mensaje en segunda persona; el dato es el mismo `is_following`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_CHECK_PERSON_FOLLOWED_BY_AUTH_USER
label: Comprobar a quién sigues
refresh: manual
props:
  - path: is_following
    label: "¿La sigues?"
  - path: username
    label: "Cuenta"
args:
  username: "octocat"
```
