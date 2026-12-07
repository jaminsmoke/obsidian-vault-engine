---
tags:
  - composio
  - github-tool
slug: "GITHUB_CHECK_IF_PULL_REQUEST_HAS_BEEN_MERGED"
nombre: "Check if pull request has been merged"
familia: "Pull requests"
tipo: "lectura"
bloque_recomendado:
  - value
bloque_compatible:
  - fields
  - button
  - actions
  - form
  - value
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "¿PR fusionado?"
---

# ¿PR fusionado?

Tool `GITHUB_CHECK_IF_PULL_REQUEST_HAS_BEEN_MERGED` · lectura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CHECK_IF_PULL_REQUEST_HAS_BEEN_MERGED`
- **Familia**: Revisión
- **Bloques compatibles**: `value`, `fields`, `form`
- **Recomendado**: `value` booleano
- **Limitaciones**: Solo lee. Devuelve `merged` y `status_code`; el PR #2 de ejemplo está fusionado.

> [!note] Respuesta verificada
> Solo lee.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: value
tool: GITHUB_CHECK_IF_PULL_REQUEST_HAS_BEEN_MERGED
path: merged
label: ¿PR #2 fusionado?
format: boolean
refresh: manual
args:
  owner: SiberIA-Solutions
  repo: WebLandingPage
  pull_number: 2
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_CHECK_IF_PULL_REQUEST_HAS_BEEN_MERGED
label: Comprobar PR fusionado
submit: Comprobar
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
