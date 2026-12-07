---
tags:
  - composio
  - github-tool
slug: "GITHUB_HOSTED_COMPUTE_DELETE_NETWORK_CONFIGURATION_FROM_ORG"
nombre: "Delete a hosted compute network configuration from an organization"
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
  - "Delete a hosted compute network configuration from an organization"
---

# Delete a hosted compute network configuration from an organization

Tool `GITHUB_HOSTED_COMPUTE_DELETE_NETWORK_CONFIGURATION_FROM_ORG` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_HOSTED_COMPUTE_DELETE_NETWORK_CONFIGURATION_FROM_ORG`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_HOSTED_COMPUTE_DELETE_NETWORK_CONFIGURATION_FROM_ORG
label: "Delete a hosted compute network configuration from an organization"
submit: Ejecutar
description: "Formulario de escritura para Delete a hosted compute network configuration from an organization. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
  - key: "network_configuration_id"
    label: "ID de la configuración de red"
    required: true
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación. Es una operación destructiva o de retirada de acceso: revisa dos veces el objetivo.
