---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_GISTS_FOR_A_USER"
nombre: "Gists de un usuario"
familia: "Usuarios y perfil"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - list
  - table
  - timeline
  - value
  - fields
  - button
  - actions
bloque_incompatible:
  - chart
estado: "completado"
aliases:
  - "Gists de usuario"
---
# Gists de un usuario

Tool `GITHUB_LIST_GISTS_FOR_A_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_GISTS_FOR_A_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `list`, `table`, `timeline`, `value`, `fields`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: `details: []` para `jaminsmoke`, que no tiene gists propios.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Gists publicados por el usuario indicado, envueltos en `details`.

```composio
type: list
tool: GITHUB_LIST_GISTS_FOR_A_USER
label: "Gists del usuario"
path: "details"
limit: 20
item: "{{description}}"
link: "{{html_url}}"
empty: "Este usuario no tiene gists."
refresh: open
args:
  username: "jaminsmoke"
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: button
tool: GITHUB_LIST_GISTS_FOR_A_USER
label: "Consultar gists"
args:
  username: "jaminsmoke"
```
