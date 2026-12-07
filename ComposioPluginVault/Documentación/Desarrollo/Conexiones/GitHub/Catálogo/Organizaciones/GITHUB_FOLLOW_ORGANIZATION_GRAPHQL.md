---
tags:
  - composio
  - github-tool
slug: "GITHUB_FOLLOW_ORGANIZATION_GRAPHQL"
nombre: "Follow Organization (GraphQL)"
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
  - "Follow Organization (GraphQL)"
---

# Follow Organization (GraphQL)

Tool `GITHUB_FOLLOW_ORGANIZATION_GRAPHQL` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_FOLLOW_ORGANIZATION_GRAPHQL`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_FOLLOW_ORGANIZATION_GRAPHQL
label: "Follow Organization (GraphQL)"
submit: Ejecutar
description: "Formulario de escritura para Follow Organization (GraphQL). Revisa los argumentos y confirma."
result: notice
fields:
  - key: "organizationId"
    label: "ID de la organización"
    required: true
  - key: "clientMutationId"
    label: "Clientmutationid"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación.
