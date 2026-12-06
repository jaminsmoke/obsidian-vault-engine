---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_USERS"
nombre: "Usuarios de GitHub"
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
  - "Listado de usuarios"
---
# Usuarios de GitHub

Tool `GITHUB_LIST_USERS` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_USERS`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `list`, `table`, `timeline`, `value`, `fields`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: 5 usuarios con `per_page: 5`; empieza por `mojombo` (id 1) y `defunkt` (id 2).

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Recorrido global de cuentas por ID ascendente; útil como paginación con `since`.

```composio
type: table
tool: GITHUB_LIST_USERS
label: "Usuarios"
path: "users"
limit: 5
link: "{{html_url}}"
refresh: open
args:
  per_page: "5"
columns:
- path: "login"
  label: "Usuario"
  link: true
- path: "id"
  label: "ID"
  format: number
- path: "type"
  label: "Tipo"
- path: "site_admin"
  label: "Admin de GitHub"
  format: boolean
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: form
tool: GITHUB_LIST_USERS
label: "Cambiar tamaño de página"
description: "Mismos argumentos que el ejemplo, con campos editables."
submit: "Ejecutar"
fields:
- key: per_page
  label: "Usuarios por página"
  default: "5"
  required: true
args:
  per_page: "5"
```
