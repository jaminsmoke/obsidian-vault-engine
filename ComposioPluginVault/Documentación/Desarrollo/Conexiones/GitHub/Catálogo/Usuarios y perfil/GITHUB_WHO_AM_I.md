---
tags:
  - composio
  - github-tool
slug: "GITHUB_WHO_AM_I"
nombre: "Quién soy"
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
  - "Identidad de la cuenta"
---
# Quién soy

Tool `GITHUB_WHO_AM_I` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_WHO_AM_I`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: `display_name: jaminsmoke` · `data.login: jaminsmoke` · id 80690017 · nombre JaminSmoke · tipo User.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Atajo de identidad: repite login, nombre e ID de la cuenta autenticada y añade `display_name`.

```composio
type: fields
tool: GITHUB_WHO_AM_I
label: "Cuenta autenticada"
refresh: manual
props:
- path: "data.login"
  label: "Usuario"
- path: "data.name"
  label: "Nombre"
- path: "data.id"
  label: "ID"
- path: "data.type"
  label: "Tipo"
- path: "data.html_url"
  label: "Perfil"
  format: link
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: value
tool: GITHUB_WHO_AM_I
label: "Usuario"
path: "data.login"
format: text
refresh: manual
```
