---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_OR_UPDATE_CUSTOM_PROPERTY_ORG"
nombre: "Create or update a custom property for an organization"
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
  - "Create or update a custom property for an organization"
---

# Create or update a custom property for an organization

Tool `GITHUB_CREATE_OR_UPDATE_CUSTOM_PROPERTY_ORG` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_OR_UPDATE_CUSTOM_PROPERTY_ORG`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_CREATE_OR_UPDATE_CUSTOM_PROPERTY_ORG
label: "Create or update a custom property for an organization"
submit: Ejecutar
description: "Formulario de escritura para Create or update a custom property for an organization. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
  - key: "regex"
    label: "Regex"
  - key: "required"
    label: "Required"
    type: checkbox
  - key: "value_type"
    label: "Tipo de valor"
    type: select
    options:
      - "string"
      - "single_select"
      - "multi_select"
      - "true_false"
      - "url"
    required: true
  - key: "description"
    label: "Description"
  - key: "default_value"
    label: "Default value"
  - key: "allowed_values"
    label: "Allowed values"
    type: textarea
  - key: "values_editable_by"
    label: "Values editable by"
    type: select
    options:
      - "org_actors"
      - "org_and_repo_actors"
  - key: "custom_property_name"
    label: "Nombre de la propiedad"
    required: true
  - key: "require_explicit_values"
    label: "Require explicit values"
    type: checkbox
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación.
