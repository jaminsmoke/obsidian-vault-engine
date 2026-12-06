---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_USER"
nombre: "Perfil público de un usuario"
familia: "Usuarios y perfil"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
  - button
  - actions
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Perfil de usuario"
---
# Perfil público de un usuario

Tool `GITHUB_GET_A_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_A_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: `jaminsmoke` · id 80690017 · 15 repos públicos · 1 seguidor · 0 siguiendo · alta 2021-03-15 · Talarrubias, Badajoz · `bio` vacío.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Devuelve el perfil público completo. `bio` viene `null`, así que el campo muestra el guion de vacío.

```composio
type: fields
tool: GITHUB_GET_A_USER
label: "Perfil de usuario"
refresh: manual
args:
  username: "jaminsmoke"
props:
- path: "login"
  label: "Usuario"
- path: "name"
  label: "Nombre"
- path: "public_repos"
  label: "Repos públicos"
  format: number
- path: "followers"
  label: "Seguidores"
  format: number
- path: "following"
  label: "Siguiendo"
  format: number
- path: "location"
  label: "Ubicación"
- path: "created_at"
  label: "Alta"
  format: date
- path: "html_url"
  label: "Perfil"
  format: link
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: form
tool: GITHUB_GET_A_USER
label: "Consultar otro usuario"
description: "Mismos argumentos que el ejemplo, con campos editables."
submit: "Ejecutar"
fields:
- key: username
  label: "Usuario de GitHub"
  default: "jaminsmoke"
  required: true
args:
  username: "jaminsmoke"
```
