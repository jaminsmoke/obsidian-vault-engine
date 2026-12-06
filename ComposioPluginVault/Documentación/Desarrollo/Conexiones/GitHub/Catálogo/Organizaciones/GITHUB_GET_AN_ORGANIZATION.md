---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_AN_ORGANIZATION"
nombre: "Get an organization"
familia: "Organizaciones"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - value
  - fields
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
  - "Organización"
---

# Organización

Tool `GITHUB_GET_AN_ORGANIZATION` · lectura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_AN_ORGANIZATION`
- **Familia**: Organizaciones
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con nombre, descripción y métricas
- **Limitaciones**: `org` es obligatorio. Los datos privados dependen de los permisos del token; la información pública funciona con `github`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Resumen

```composio
type: fields
tool: GITHUB_GET_AN_ORGANIZATION
label: Organización
refresh: manual
props:
  - path: login
    label: Login
  - path: name
    label: Nombre
  - path: description
    label: Descripción
  - path: public_repos
    label: Repos públicos
    format: number
  - path: followers
    label: Seguidores
    format: number
  - path: html_url
    label: Web
    format: link
args:
  org: github
```
