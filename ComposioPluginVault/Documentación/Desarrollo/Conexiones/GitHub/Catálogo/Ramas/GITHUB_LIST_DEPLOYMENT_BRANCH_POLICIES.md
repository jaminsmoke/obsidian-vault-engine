---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_DEPLOYMENT_BRANCH_POLICIES"
nombre: "List deployment branch policies"
familia: "Ramas"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - value
  - list
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "List deployment branch policies"
---

# List deployment branch policies

Tool `GITHUB_LIST_DEPLOYMENT_BRANCH_POLICIES` · lectura · Ramas.

## Ficha

- **Bloques compatibles**: `table`, `list`, `value`, `form`
- **Recomendado**: `table` con patrón y tipo
- **Limitaciones**: el repositorio debe tener entornos. El ejemplo usa `vercel/next.js`, que tiene el entorno `bot-approved`.

## Políticas del entorno

```composio
type: table
tool: GITHUB_LIST_DEPLOYMENT_BRANCH_POLICIES
path: branch_policies
label: Políticas de despliegue
limit: 20
empty: Sin políticas.
refresh: manual
columns:
  - label: Patrón
    path: name
  - label: Tipo
    path: type
  - label: ID
    path: id
    format: number
args:
  owner: vercel
  repo: next.js
  environment_name: bot-approved
  per_page: 20
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_DEPLOYMENT_BRANCH_POLICIES
label: Formulario compatible
description: Mismos argumentos que el ejemplo, con campos editables.
submit: Ejecutar
fields:
- key: owner
  label: Propietario
  default: vercel
  required: true
- key: repo
  label: Repositorio
  default: next.js
  required: true
- key: environment_name
  label: Entorno
  default: bot-approved
  required: true
  type: select
  options:
  - bot-approved
  - Production
  - Preview
  - copilot
  optionsFrom:
    tool: GITHUB_LIST_ENVIRONMENTS
    pages: 10
    args:
      owner: '{{owner}}'
      repo: '{{repo}}'
      per_page: 100
    path: environments
    valuePath: name
    labelPath: name
- key: per_page
  label: Resultados por página
  type: number
  default: 10
args:
  per_page: 20
```
