---
tags:
  - composio
  - github-tool
slug: "GITHUB_OIDC_CREATE_OIDC_CUSTOM_PROPERTY_INCLUSION_FOR_ORG"
nombre: "Create an OIDC custom property inclusion for an organization"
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
  - "Create an OIDC custom property inclusion for an organization"
---

# Create an OIDC custom property inclusion for an organization

Tool `GITHUB_OIDC_CREATE_OIDC_CUSTOM_PROPERTY_INCLUSION_FOR_ORG` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_OIDC_CREATE_OIDC_CUSTOM_PROPERTY_INCLUSION_FOR_ORG`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_OIDC_CREATE_OIDC_CUSTOM_PROPERTY_INCLUSION_FOR_ORG
label: "Create an OIDC custom property inclusion for an organization"
submit: Ejecutar
description: "Formulario de escritura para Create an OIDC custom property inclusion for an organization. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
  - key: "custom_property_name"
    label: "Nombre de la propiedad"
    required: true
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación.
