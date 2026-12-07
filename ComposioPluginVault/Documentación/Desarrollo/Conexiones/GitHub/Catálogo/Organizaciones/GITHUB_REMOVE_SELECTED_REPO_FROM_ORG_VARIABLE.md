---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_SELECTED_REPO_FROM_ORG_VARIABLE"
nombre: "Remove selected repository from an organization variable"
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
  - "Remove selected repository from an organization variable"
---

# Remove selected repository from an organization variable

Tool `GITHUB_REMOVE_SELECTED_REPO_FROM_ORG_VARIABLE` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_SELECTED_REPO_FROM_ORG_VARIABLE`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_REMOVE_SELECTED_REPO_FROM_ORG_VARIABLE
label: "Remove selected repository from an organization variable"
submit: Ejecutar
description: "Formulario de escritura para Remove selected repository from an organization variable. Revisa los argumentos y confirma."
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
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación. Es una operación destructiva o de retirada de acceso: revisa dos veces el objetivo.
