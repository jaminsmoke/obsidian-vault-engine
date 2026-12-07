---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_LIST_ATTESTATIONS"
nombre: "Atestaciones de una organización"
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
  - "Atestaciones de una organización"
---

# Atestaciones de una organización

Tool `GITHUB_ORGS_LIST_ATTESTATIONS` · lectura · Dependencias y SBOM.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_LIST_ATTESTATIONS`
- **Familia**: Dependencias y SBOM
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la organización tenga atestaciones
- **Limitaciones**: Responde 404 en `/orgs/SiberIA-Solutions/attestations/{digest}`: la organización no tiene atestaciones para ese digest.

Lista las atestaciones que una organización publica para un digest.

Sin ejemplo: la organización no tiene atestaciones y la API responde 404.

