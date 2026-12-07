---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_EXT_PROPS_FOR_REPOS_UPSERT_ORG_VALUES"
nombre: "Create or update external custom property values for organization repositories"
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
  - "Create or update external custom property values for organization repositories"
---

# Create or update external custom property values for organization repositories

Tool `GITHUB_ORGS_EXT_PROPS_FOR_REPOS_UPSERT_ORG_VALUES` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_EXT_PROPS_FOR_REPOS_UPSERT_ORG_VALUES`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_ORGS_EXT_PROPS_FOR_REPOS_UPSERT_ORG_VALUES
label: "Create or update external custom property values for organization repositories"
submit: Ejecutar
description: "Formulario de escritura para Create or update external custom property values for organization repositories. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
  - key: "properties"
    label: "Propiedades"
    type: textarea
    required: true
  - key: "repository_names"
    label: "Nombres de repositorios"
    type: textarea
    required: true
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación.
