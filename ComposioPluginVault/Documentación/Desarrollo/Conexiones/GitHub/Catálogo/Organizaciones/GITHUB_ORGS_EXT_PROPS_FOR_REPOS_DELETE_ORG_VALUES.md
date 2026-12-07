---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_EXT_PROPS_FOR_REPOS_DELETE_ORG_VALUES"
nombre: "Remove all external custom property values for a property across all organization repositories"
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
  - "Remove all external custom property values for a property across all organization repositories"
---

# Remove all external custom property values for a property across all organization repositories

Tool `GITHUB_ORGS_EXT_PROPS_FOR_REPOS_DELETE_ORG_VALUES` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_EXT_PROPS_FOR_REPOS_DELETE_ORG_VALUES`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_ORGS_EXT_PROPS_FOR_REPOS_DELETE_ORG_VALUES
label: "Remove all external custom property values for a property across all organization repositories"
submit: Ejecutar
description: "Formulario de escritura para Remove all external custom property values for a property across all organization repositories. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
  - key: "property_name"
    label: "Nombre de la propiedad"
    required: true
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación. Es una operación destructiva o de retirada de acceso: revisa dos veces el objetivo.
