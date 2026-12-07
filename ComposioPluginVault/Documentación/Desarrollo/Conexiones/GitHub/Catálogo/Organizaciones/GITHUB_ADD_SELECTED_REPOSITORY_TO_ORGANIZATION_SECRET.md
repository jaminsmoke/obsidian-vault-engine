---
tags:
  - composio
  - github-tool
slug: "GITHUB_ADD_SELECTED_REPOSITORY_TO_ORGANIZATION_SECRET"
nombre: "Add selected repository to an organization secret"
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
  - "Add selected repository to an organization secret"
---

# Add selected repository to an organization secret

Tool `GITHUB_ADD_SELECTED_REPOSITORY_TO_ORGANIZATION_SECRET` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ADD_SELECTED_REPOSITORY_TO_ORGANIZATION_SECRET`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_ADD_SELECTED_REPOSITORY_TO_ORGANIZATION_SECRET
label: "Add selected repository to an organization secret"
submit: Ejecutar
description: "Formulario de escritura para Add selected repository to an organization secret. Revisa los argumentos y confirma."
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
