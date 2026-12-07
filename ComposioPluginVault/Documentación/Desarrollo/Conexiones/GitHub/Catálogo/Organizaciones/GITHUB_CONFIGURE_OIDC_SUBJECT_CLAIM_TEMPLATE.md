---
tags:
  - composio
  - github-tool
slug: "GITHUB_CONFIGURE_OIDC_SUBJECT_CLAIM_TEMPLATE"
nombre: "Configure OIDC subject claim template"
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
  - "Configure OIDC subject claim template"
---

# Configure OIDC subject claim template

Tool `GITHUB_CONFIGURE_OIDC_SUBJECT_CLAIM_TEMPLATE` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CONFIGURE_OIDC_SUBJECT_CLAIM_TEMPLATE`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_CONFIGURE_OIDC_SUBJECT_CLAIM_TEMPLATE
label: "Configure OIDC subject claim template"
submit: Ejecutar
description: "Formulario de escritura para Configure OIDC subject claim template. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
  - key: "include_claim_keys"
    label: "Claves incluidas"
    type: textarea
    required: true
  - key: "use_immutable_subject"
    label: "Use immutable subject"
    type: checkbox
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación.
