---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_AN_ORGANIZATION_ROLE_FROM_A_USER"
nombre: "Remove an organization role from a user"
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
  - "Remove an organization role from a user"
---

# Remove an organization role from a user

Tool `GITHUB_REMOVE_AN_ORGANIZATION_ROLE_FROM_A_USER` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_AN_ORGANIZATION_ROLE_FROM_A_USER`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_REMOVE_AN_ORGANIZATION_ROLE_FROM_A_USER
label: "Remove an organization role from a user"
submit: Ejecutar
description: "Formulario de escritura para Remove an organization role from a user. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
  - key: "role_id"
    label: "ID del rol"
    type: number
    required: true
  - key: "username"
    label: "Usuario"
    required: true
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación. Es una operación destructiva o de retirada de acceso: revisa dos veces el objetivo.
