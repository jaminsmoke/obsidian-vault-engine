---
tags:
  - composio
  - github-tool
slug: "GITHUB_MERGE_A_PULL_REQUEST"
nombre: "Merge a pull request"
familia: "Pull requests"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Fusionar PR"
---

# Fusionar PR

Tool `GITHUB_MERGE_A_PULL_REQUEST` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_MERGE_A_PULL_REQUEST`
- **Familia**: Revisión
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con método de merge y confirmación
- **Limitaciones**: Escritura destructiva: permiso global y confirmación. El PR debe ser fusionable y cumplir las protecciones de rama. `sha` fija el commit de cabeza para evitar fusionar cambios posteriores. El PR #2 de ejemplo ya está fusionado; cámbialo por uno abierto.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_MERGE_A_PULL_REQUEST
label: Fusionar PR
submit: Fusionar
description: "Fusiona un PR en SiberIA-Solutions/WebLandingPage. Revisa el PR antes de confirmar."
result: notice
successMessage: PR fusionado.
fields:
- key: pull_number
  label: Número de PR
  type: number
  default: 2
  required: true
- key: merge_method
  label: Método
  type: select
  default: squash
  options:
  - merge
  - squash
  - rebase
- key: sha
  label: SHA de cabeza
  placeholder: Opcional; evita fusionar cambios nuevos
- key: commit_title
  label: Título del commit
- key: commit_message
  label: Mensaje del commit
  type: textarea
args:
  owner: SiberIA-Solutions
  repo: WebLandingPage
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool.

## Ejemplo compatible

Acción alternativa para la misma tool.

```composio
type: actions
label: Acción compatible
description: Ejecuta la tool desde un botón.
buttons:
- label: Fusionar PR
  tool: GITHUB_MERGE_A_PULL_REQUEST
  result: notice
  args:
    owner: SiberIA-Solutions
    repo: WebLandingPage
    pull_number: 2
    merge_method: squash
  confirm: true
```
