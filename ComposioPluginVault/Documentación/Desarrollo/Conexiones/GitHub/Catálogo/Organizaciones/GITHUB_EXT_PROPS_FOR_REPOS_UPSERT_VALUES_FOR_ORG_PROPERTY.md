---
tags:
  - composio
  - github-tool
slug: "GITHUB_EXT_PROPS_FOR_REPOS_UPSERT_VALUES_FOR_ORG_PROPERTY"
nombre: "Create or update external custom property values for a property across organization repositories"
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
  - "Create or update external custom property values for a property across organization repositories"
---

# Create or update external custom property values for a property across organization repositories

Tool `GITHUB_EXT_PROPS_FOR_REPOS_UPSERT_VALUES_FOR_ORG_PROPERTY` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_EXT_PROPS_FOR_REPOS_UPSERT_VALUES_FOR_ORG_PROPERTY`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_EXT_PROPS_FOR_REPOS_UPSERT_VALUES_FOR_ORG_PROPERTY
label: "Create or update external custom property values for a property across organization repositories"
submit: Ejecutar
description: "Formulario de escritura para Create or update external custom property values for a property across organization repositories. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
  - key: "property_name"
    label: "Nombre de la propiedad"
    required: true
  - key: "repository_values"
    label: "Valores por repositorio"
    type: textarea
    required: true
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación.
