---
tags:
  - composio
  - github-tool
slug: "GITHUB_UNLOCK_ORGANIZATION_REPOSITORY"
nombre: "Unlock an organization repository"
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
  - "Unlock an organization repository"
---

# Unlock an organization repository

Tool `GITHUB_UNLOCK_ORGANIZATION_REPOSITORY` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UNLOCK_ORGANIZATION_REPOSITORY`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_UNLOCK_ORGANIZATION_REPOSITORY
label: "Unlock an organization repository"
submit: Ejecutar
description: "Formulario de escritura para Unlock an organization repository. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
  - key: "repo_name"
    label: "Nombre del repositorio"
    required: true
  - key: "migration_id"
    label: "ID de la migración"
    type: number
    required: true
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación. Es una operación destructiva o de retirada de acceso: revisa dos veces el objetivo.
