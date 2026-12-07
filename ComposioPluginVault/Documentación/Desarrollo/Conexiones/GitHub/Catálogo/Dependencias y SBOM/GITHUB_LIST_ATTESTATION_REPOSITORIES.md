---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_ATTESTATION_REPOSITORIES"
nombre: "Repositorios con atestaciones"
familia: "Dependencias y SBOM"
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
  - "Repositorios con atestaciones"
---

# Repositorios con atestaciones

Tool `GITHUB_LIST_ATTESTATION_REPOSITORIES` · lectura · Dependencias y SBOM.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_ATTESTATION_REPOSITORIES`
- **Familia**: Dependencias y SBOM
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `list` cuando la organización tenga atestaciones
- **Limitaciones**: Responde 404 con el mensaje propio de la tool, «Organization not found or endpoint not available»: el listado solo existe para organizaciones con atestaciones y permiso sobre ellas, y `SiberIA-Solutions` no las tiene.

Lista los repositorios de una organización que publican atestaciones.

Sin ejemplo: la organización no tiene atestaciones y la API responde 404.

