---
tags:
  - composio
  - github-tool
slug: "GITHUB_ADD_SELECTED_REPOSITORY_TO_ORGANIZATION_VARIABLE"
nombre: "Add selected repository to an organization variable"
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
  - "Add selected repository to an organization variable"
---

# Add selected repository to an organization variable

Tool `GITHUB_ADD_SELECTED_REPOSITORY_TO_ORGANIZATION_VARIABLE` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ADD_SELECTED_REPOSITORY_TO_ORGANIZATION_VARIABLE`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_ADD_SELECTED_REPOSITORY_TO_ORGANIZATION_VARIABLE
label: "Add selected repository to an organization variable"
submit: Ejecutar
description: "Formulario de escritura para Add selected repository to an organization variable. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
  - key: "name"
    label: "Nombre"
    required: true
  - key: "repository_id"
    label: "ID del repositorio"
    type: number
    required: true
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación.
