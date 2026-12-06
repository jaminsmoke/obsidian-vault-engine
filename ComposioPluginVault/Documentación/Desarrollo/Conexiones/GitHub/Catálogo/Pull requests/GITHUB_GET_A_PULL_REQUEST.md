---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_PULL_REQUEST"
nombre: "Get a pull request"
familia: "Pull requests"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - value
  - button
  - actions
  - form
  - fields
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Detalle de PR"
---

# Detalle de PR

Tool `GITHUB_GET_A_PULL_REQUEST` · lectura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_A_PULL_REQUEST`
- **Familia**: Revisión
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con estado, ramas, cambios y enlace
- **Limitaciones**: Solo lee. El PR #2 de ejemplo está fusionado, pero sirve para ver la forma de la respuesta.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_A_PULL_REQUEST
label: Pull request #2
props:
  - path: title
    label: Título
  - path: state
    label: Estado
    format: badge
    map:
      open: green
      closed: red
  - path: user.login
    label: Autor
  - path: head.ref
    label: Rama origen
  - path: base.ref
    label: Rama destino
  - path: merged
    label: Fusionado
    format: boolean
  - path: changed_files
    label: Archivos
    format: number
  - path: additions
    label: Añadidas
    format: number
  - path: deletions
    label: Borradas
    format: number
  - path: html_url
    label: Enlace
    format: link
refresh: manual
ttl: 120
args:
  owner: SiberIA-Solutions
  repo: WebLandingPage
  pull_number: 2
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_GET_A_PULL_REQUEST
label: Consultar PR
submit: Consultar
fields:
- key: pull_number
  label: Número de PR
  type: number
  default: 2
  required: true
args:
  owner: SiberIA-Solutions
  repo: WebLandingPage
```
