---
tags:
  - composio
  - github-tool
slug: "GITHUB_PRIVATE_REGISTRIES_GET_ORG_PRIVATE_REGISTRY"
nombre: "Registro privado de la organización"
familia: "Paquetes"
tipo: "lectura"
bloque_recomendado:
  - value
bloque_compatible:
  - value
  - fields
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "parcial"
aliases:
  - "Registro privado de la organización"
---

# Registro privado de la organización

Tool `GITHUB_PRIVATE_REGISTRIES_GET_ORG_PRIVATE_REGISTRY` · lectura · Paquetes.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_PRIVATE_REGISTRIES_GET_ORG_PRIVATE_REGISTRY`
- **Familia**: Paquetes
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la conexión tenga el scope de paquetes
- **Limitaciones**: Devuelve 403 «You must be an org admin or have the org private registries fine-grained permission»: hace falta administración de la organización o el permiso específico de registros privados.

Sin ejemplo: falta administración de la organización o permiso de registros privados.
