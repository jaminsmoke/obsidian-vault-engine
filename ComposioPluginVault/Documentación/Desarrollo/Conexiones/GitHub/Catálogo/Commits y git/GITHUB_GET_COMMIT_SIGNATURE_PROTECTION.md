---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_COMMIT_SIGNATURE_PROTECTION"
nombre: "Get commit signature protection"
familia: "Commits y git"
tipo: "lectura"
estado: "parcial"
---

# Get commit signature protection

Tool `GITHUB_GET_COMMIT_SIGNATURE_PROTECTION` · lectura · Commits y git.

## Ficha

- **Bloques compatibles**: `form`, `fields`, `value`
- **Recomendado**: `form` con la rama protegida
- **Limitaciones**: solo funciona con protección clásica de rama y permisos de administración. La rama `main` del repositorio de ejemplo no tiene esa protección, así que queda pendiente de probar con una rama configurada.

## Consulta

```composio
type: form
tool: GITHUB_GET_COMMIT_SIGNATURE_PROTECTION
label: Protección de firmas
submit: Consultar
description: Comprueba si la rama exige firmas.
fields:
- key: owner
  label: Propietario
  default: jaminsmoke
  required: true
- key: repo
  label: Repositorio
  default: obsidian-composio-tools
  required: true
- key: branch
  label: Rama
  default: main
  required: true
  type: select
  options:
  - main
  optionsFrom:
    tool: GITHUB_LIST_BRANCHES
    pages: 10
    args:
      owner: '{{owner}}'
      repo: '{{repo}}'
      per_page: 100
    path: branches
    valuePath: name
    labelPath: name
```
