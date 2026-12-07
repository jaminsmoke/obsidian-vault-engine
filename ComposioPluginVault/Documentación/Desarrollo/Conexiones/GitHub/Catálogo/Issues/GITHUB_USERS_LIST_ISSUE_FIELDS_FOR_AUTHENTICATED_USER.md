---
tags:
  - composio
  - github-tool
slug: "GITHUB_USERS_LIST_ISSUE_FIELDS_FOR_AUTHENTICATED_USER"
nombre: "Mis issue fields"
familia: "Issues"
tipo: "lectura"
bloque_recomendado:
  - list
bloque_compatible:
  - list
  - table
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Mis issue fields"
---
# Mis issue fields

Tool `GITHUB_USERS_LIST_ISSUE_FIELDS_FOR_AUTHENTICATED_USER` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_USERS_LIST_ISSUE_FIELDS_FOR_AUTHENTICATED_USER`
- **Familia**: Issues
- **Bloques compatibles**: `list`, `table`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list`
- **Datos verificados**: `details: []`: la cuenta no tiene issue fields propios definidos.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista los issue fields (campos personalizados) de la cuenta autenticada.

```composio
type: list
tool: GITHUB_USERS_LIST_ISSUE_FIELDS_FOR_AUTHENTICATED_USER
path: details
label: Mis issue fields
item: "{{name}}"
subtitle: "{{data_type}}"
limit: 20
empty: Sin campos personalizados.
refresh: manual
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: table
tool: GITHUB_USERS_LIST_ISSUE_FIELDS_FOR_AUTHENTICATED_USER
path: details
label: Campos
limit: 20
empty: Sin campos.
refresh: manual
columns:
  - label: Nombre
    path: name
  - label: Tipo
    path: data_type
```
