---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_A_CUSTOM_ORGANIZATION_ROLE"
nombre: "Update a custom organization role"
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
  - "Update a custom organization role"
---

# Update a custom organization role

Tool `GITHUB_UPDATE_A_CUSTOM_ORGANIZATION_ROLE` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_A_CUSTOM_ORGANIZATION_ROLE`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_UPDATE_A_CUSTOM_ORGANIZATION_ROLE
label: "Update a custom organization role"
submit: Ejecutar
description: "Formulario de escritura para Update a custom organization role. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
  - key: "name"
    label: "Nombre"
  - key: "role_id"
    label: "ID del rol"
    type: number
    required: true
  - key: "base_role"
    label: "Base role"
  - key: "description"
    label: "Description"
  - key: "permissions"
    label: "Permisos"
    type: textarea
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación.
