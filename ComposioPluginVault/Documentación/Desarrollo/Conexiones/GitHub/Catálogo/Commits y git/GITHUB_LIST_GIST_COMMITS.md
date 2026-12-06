---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_GIST_COMMITS"
nombre: "List gist commits"
familia: "Commits y git"
tipo: "lectura"
estado: "parcial"
---

# List gist commits

Tool `GITHUB_LIST_GIST_COMMITS` · lectura · Commits y git.

## Ficha

- **Bloques compatibles**: `form`, `table`, `list`
- **Recomendado**: `form` con el id de un gist existente
- **Limitaciones**: necesita un `gist_id` real. La cuenta de ejemplo no tiene gists, así que queda pendiente de probar con uno propio o público.

## Consulta

```composio
type: form
tool: GITHUB_LIST_GIST_COMMITS
label: Commits del gist
submit: Consultar
description: Lista el historial de un gist concreto.
fields:
  - key: gist_id
    label: ID del gist
    placeholder: 0123456789abcdef0123456789abcdef
    required: true
```
