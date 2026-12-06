---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_GET_IMMUTABLE_RELEASES_SETTINGS_REPOSITORIES"
nombre: "List selected repositories for immutable releases enforcement"
familia: "Releases y tags"
tipo: "lectura"
estado: "parcial"
---

# List selected repositories for immutable releases enforcement

Tool `GITHUB_ORGS_GET_IMMUTABLE_RELEASES_SETTINGS_REPOSITORIES` · lectura · Releases y tags.

## Ficha

- **Bloques compatibles**: `form`, `table`, `list`
- **Recomendado**: `form` mientras la organización no tenga repositorios forzados
- **Limitaciones**: necesita `admin:org`. Si la organización no tiene ninguna release inmutable forzada, GitHub responde `409` en lugar de una lista vacía.

## Consulta de repositorios

```composio
type: form
tool: GITHUB_ORGS_GET_IMMUTABLE_RELEASES_SETTINGS_REPOSITORIES
label: Repositorios con releases inmutables
submit: Consultar
description: Devuelve la lista o un 409 si no hay ninguno forzado.
fields:
  - key: org
    label: Organización
    default: SiberIA-Solutions
    required: true
```
