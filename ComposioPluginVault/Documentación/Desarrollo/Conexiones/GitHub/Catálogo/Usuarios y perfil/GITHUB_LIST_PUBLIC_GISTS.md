---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_PUBLIC_GISTS"
nombre: "Gists públicos globales"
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
  - "Gists públicos"
---
# Gists públicos globales

Tool `GITHUB_LIST_PUBLIC_GISTS` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_PUBLIC_GISTS`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `list`, `table`, `timeline`, `value`, `fields`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: 30 gists públicos de otras cuentas; el primero es de `gnodet`, con 1 archivo y 0 comentarios.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Escaparate global de gists públicos, no del usuario. Se usa para leer un gist ajeno con `GET_GIST`.

```composio
type: table
tool: GITHUB_LIST_PUBLIC_GISTS
label: "Gists públicos"
path: "details"
limit: 10
link: "{{html_url}}"
refresh: open
columns:
- path: "description"
  label: "Descripción"
  link: true
- path: "comments"
  label: "Comentarios"
  format: number
- path: "created_at"
  label: "Creado"
  format: date
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: list
tool: GITHUB_LIST_PUBLIC_GISTS
label: "Gists en lista"
path: "details"
limit: 10
item: "{{description}}"
link: "{{html_url}}"
refresh: open
```
