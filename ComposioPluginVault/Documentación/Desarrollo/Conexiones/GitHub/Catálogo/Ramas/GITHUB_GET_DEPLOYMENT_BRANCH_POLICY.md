---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_DEPLOYMENT_BRANCH_POLICY"
nombre: "Get a deployment branch policy"
familia: "Ramas"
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
  - "Get a deployment branch policy"
---

# Get a deployment branch policy

Tool `GITHUB_GET_DEPLOYMENT_BRANCH_POLICY` · lectura · Ramas.

## Ficha

- **Bloques compatibles**: `fields`, `value`, `form`
- **Recomendado**: `fields` cuando ya conoces el entorno y el id de la política
- **Limitaciones**: el repositorio debe tener entornos y la política debe existir. El ejemplo usa `vercel/next.js`, que sí tiene entornos configurados.

## Política de despliegue

```composio
type: fields
tool: GITHUB_GET_DEPLOYMENT_BRANCH_POLICY
label: Política bot-approved
refresh: manual
props:
  - path: id
    label: ID
    format: number
  - path: name
    label: Patrón
  - path: type
    label: Tipo
args:
  owner: vercel
  repo: next.js
  environment_name: bot-approved
  branch_policy_id: 62938307
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_GET_DEPLOYMENT_BRANCH_POLICY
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
- key: branch_policy_id
  label: ID de la política
  type: number
  default: 62938307
  required: true
```
