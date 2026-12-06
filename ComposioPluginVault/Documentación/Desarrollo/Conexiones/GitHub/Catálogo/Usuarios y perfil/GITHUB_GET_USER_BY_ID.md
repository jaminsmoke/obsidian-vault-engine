---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_USER_BY_ID"
nombre: "Usuario por ID"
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
  - "Usuario por id"
---
# Usuario por ID

Tool `GITHUB_GET_USER_BY_ID` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_USER_BY_ID`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: `80690017` devuelve `jaminsmoke`, tipo `User`, 15 repos públicos.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Resuelve el login a partir del ID numérico de la cuenta.

```composio
type: fields
tool: GITHUB_GET_USER_BY_ID
label: "Usuario por ID"
refresh: manual
args:
  account_id: "80690017"
props:
- path: "login"
  label: "Usuario"
- path: "name"
  label: "Nombre"
- path: "id"
  label: "ID"
- path: "type"
  label: "Tipo"
- path: "public_repos"
  label: "Repos públicos"
  format: number
- path: "html_url"
  label: "Perfil"
  format: link
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: form
tool: GITHUB_GET_USER_BY_ID
label: "Consultar por ID"
description: "Mismos argumentos que el ejemplo, con campos editables."
submit: "Ejecutar"
fields:
- key: account_id
  label: "ID de cuenta"
  default: "80690017"
  required: true
args:
  account_id: "80690017"
```
