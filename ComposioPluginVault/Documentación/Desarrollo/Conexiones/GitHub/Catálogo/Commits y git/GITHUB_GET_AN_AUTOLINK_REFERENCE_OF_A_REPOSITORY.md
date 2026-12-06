---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_AN_AUTOLINK_REFERENCE_OF_A_REPOSITORY"
nombre: "Get an autolink reference of a repository"
familia: "Commits y git"
tipo: "lectura"
estado: "parcial"
---

# Get an autolink reference of a repository

Tool `GITHUB_GET_AN_AUTOLINK_REFERENCE_OF_A_REPOSITORY` · lectura · Commits y git.

## Ficha

- **Bloques compatibles**: `form`, `fields`
- **Recomendado**: `form` con el id del autolink
- **Limitaciones**: requiere acceso de administración y que el repositorio tenga autolinks configurados. No hay ninguno en el repositorio de ejemplo, así que queda pendiente de probar con datos reales.

## Consulta

```composio
type: form
tool: GITHUB_GET_AN_AUTOLINK_REFERENCE_OF_A_REPOSITORY
label: Autolink
submit: Consultar
description: Consulta un autolink por su id numérico.
fields:
  - key: owner
    label: Propietario
    default: jaminsmoke
    required: true
  - key: repo
    label: Repositorio
    default: obsidian-composio-tools
    required: true
  - key: autolink_id
    label: ID
    type: number
    default: 1
    required: true
```
