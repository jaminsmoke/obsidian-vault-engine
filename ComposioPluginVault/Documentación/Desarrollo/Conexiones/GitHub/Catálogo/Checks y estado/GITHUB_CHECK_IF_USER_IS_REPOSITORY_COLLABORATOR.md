---
tags:
  - composio
  - github-tool
slug: "GITHUB_CHECK_IF_USER_IS_REPOSITORY_COLLABORATOR"
nombre: "Comprobar si una cuenta es colaboradora"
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
  - "Comprobar si una cuenta es colaboradora"
---

# Comprobar si una cuenta es colaboradora

Tool `GITHUB_CHECK_IF_USER_IS_REPOSITORY_COLLABORATOR` · lectura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CHECK_IF_USER_IS_REPOSITORY_COLLABORATOR`
- **Familia**: Checks y estado
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: Un colaborador directo da `true`; un miembro de la organización sin acceso explícito no cuenta.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_CHECK_IF_USER_IS_REPOSITORY_COLLABORATOR
label: Comprobar si una cuenta es colaboradora
refresh: manual
props:
  - path: is_collaborator
    label: "¿Es colaboradora?"
  - path: username
    label: "Cuenta"
args:
  owner: jaminsmoke
  repo: PersonalBar
  username: "jaminsmoke"
```
