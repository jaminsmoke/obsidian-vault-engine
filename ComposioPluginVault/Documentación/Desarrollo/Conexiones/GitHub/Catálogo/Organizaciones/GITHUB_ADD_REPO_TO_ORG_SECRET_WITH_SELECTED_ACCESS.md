---
tags:
  - composio
  - github-tool
slug: "GITHUB_ADD_REPO_TO_ORG_SECRET_WITH_SELECTED_ACCESS"
nombre: "Add repo to org secret with selected access"
familia: "Organizaciones"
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
  - "Add repo to org secret with selected access"
---

# Add repo to org secret with selected access

Tool `GITHUB_ADD_REPO_TO_ORG_SECRET_WITH_SELECTED_ACCESS` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ADD_REPO_TO_ORG_SECRET_WITH_SELECTED_ACCESS`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_ADD_REPO_TO_ORG_SECRET_WITH_SELECTED_ACCESS
label: "Add repo to org secret with selected access"
submit: Ejecutar
description: "Formulario de escritura para Add repo to org secret with selected access. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
  - key: "secret_name"
    label: "Nombre del secreto"
    required: true
  - key: "repository_id"
    label: "ID del repositorio"
    type: number
    required: true
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación. No escribas secretos reales en la nota; el formulario los envía a GitHub.
