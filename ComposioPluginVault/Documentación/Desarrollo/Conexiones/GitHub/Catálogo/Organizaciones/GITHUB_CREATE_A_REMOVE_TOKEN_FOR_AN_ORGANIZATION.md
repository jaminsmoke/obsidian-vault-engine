---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_REMOVE_TOKEN_FOR_AN_ORGANIZATION"
nombre: "Create a remove token for an organization"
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
  - "Create a remove token for an organization"
---

# Create a remove token for an organization

Tool `GITHUB_CREATE_A_REMOVE_TOKEN_FOR_AN_ORGANIZATION` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_REMOVE_TOKEN_FOR_AN_ORGANIZATION`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_CREATE_A_REMOVE_TOKEN_FOR_AN_ORGANIZATION
label: "Create a remove token for an organization"
submit: Ejecutar
description: "Formulario de escritura para Create a remove token for an organization. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación. Es una operación destructiva o de retirada de acceso: revisa dos veces el objetivo.
