---
tags:
  - composio
  - github-tool
slug: "GITHUB_HOSTED_COMPUTE_UPDATE_NETWORK_CONFIGURATION_FOR_ORG"
nombre: "Update a hosted compute network configuration for an organization"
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
  - "Update a hosted compute network configuration for an organization"
---

# Update a hosted compute network configuration for an organization

Tool `GITHUB_HOSTED_COMPUTE_UPDATE_NETWORK_CONFIGURATION_FOR_ORG` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_HOSTED_COMPUTE_UPDATE_NETWORK_CONFIGURATION_FOR_ORG`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_HOSTED_COMPUTE_UPDATE_NETWORK_CONFIGURATION_FOR_ORG
label: "Update a hosted compute network configuration for an organization"
submit: Ejecutar
description: "Formulario de escritura para Update a hosted compute network configuration for an organization. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
  - key: "name"
    label: "Nombre"
  - key: "compute_service"
    label: "Compute service"
    type: select
    options:
      - "none"
      - "actions"
  - key: "network_settings_ids"
    label: "IDs de configuración de red"
    type: textarea
  - key: "failover_network_enabled"
    label: "Failover network enabled"
    type: checkbox
  - key: "network_configuration_id"
    label: "ID de la configuración de red"
    required: true
  - key: "failover_network_settings_ids"
    label: "Failover network settings ids"
    type: textarea
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación.
