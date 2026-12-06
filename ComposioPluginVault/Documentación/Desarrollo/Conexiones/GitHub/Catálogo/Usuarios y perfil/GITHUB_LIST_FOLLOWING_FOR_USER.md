---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_FOLLOWING_FOR_USER"
nombre: "A quién sigue un usuario"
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
  - "Siguiendo"
---
# A quién sigue un usuario

Tool `GITHUB_LIST_FOLLOWING_FOR_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_FOLLOWING_FOR_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `list`, `table`, `timeline`, `value`, `fields`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: `following: []`: `jaminsmoke` no sigue a ninguna cuenta.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista de cuentas seguidas por el usuario indicado.

```composio
type: list
tool: GITHUB_LIST_FOLLOWING_FOR_USER
label: "Cuentas seguidas"
path: "following"
limit: 20
item: "{{login}}"
link: "{{html_url}}"
empty: "Este usuario no sigue a nadie."
refresh: open
args:
  username: "jaminsmoke"
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: button
tool: GITHUB_LIST_FOLLOWING_FOR_USER
label: "Actualizar seguidos"
args:
  username: "jaminsmoke"
```
