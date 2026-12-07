---
tags:
  - composio
  - github-tool
slug: "GITHUB_SET_SELECTED_REPOS_FOR_ORG_VARIABLE"
nombre: "Set selected repositories for an organization variable"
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
  - "Set selected repositories for an organization variable"
---

# Set selected repositories for an organization variable

Tool `GITHUB_SET_SELECTED_REPOS_FOR_ORG_VARIABLE` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SET_SELECTED_REPOS_FOR_ORG_VARIABLE`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_SET_SELECTED_REPOS_FOR_ORG_VARIABLE
label: "Set selected repositories for an organization variable"
submit: Ejecutar
description: "Formulario de escritura para Set selected repositories for an organization variable. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
  - key: "name"
    label: "Nombre"
    required: true
  - key: "selected_repository_ids"
    label: "IDs de repositorios seleccionados"
    type: textarea
    required: true
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación.
