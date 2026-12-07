---
tags:
  - composio
  - github-tool
slug: "GITHUB_UNFOLLOW_ORGANIZATION"
nombre: "Unfollow organization"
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
  - "Unfollow organization"
---

# Unfollow organization

Tool `GITHUB_UNFOLLOW_ORGANIZATION` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UNFOLLOW_ORGANIZATION`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_UNFOLLOW_ORGANIZATION
label: "Unfollow organization"
submit: Ejecutar
description: "Formulario de escritura para Unfollow organization. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "organizationId"
    label: "ID de la organización"
    required: true
  - key: "clientMutationId"
    label: "Clientmutationid"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación. Es una operación destructiva o de retirada de acceso: revisa dos veces el objetivo.
