---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_USERS_ATTESTATIONS"
nombre: "Atestaciones de una cuenta"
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
  - "Atestaciones de una cuenta"
---

# Atestaciones de una cuenta

Tool `GITHUB_GET_USERS_ATTESTATIONS` · lectura · Dependencias y SBOM.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_USERS_ATTESTATIONS`
- **Familia**: Dependencias y SBOM
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga atestaciones
- **Limitaciones**: Devuelve `{"attestations": []}` para `jaminsmoke` con el digest del commit: la cuenta no ha atestado ese artefacto, así que no hay elementos con los que validar la plantilla.

Lista las atestaciones publicadas por una cuenta de usuario para un digest.

Sin ejemplo: la cuenta no tiene atestaciones y la API devuelve una lista vacía.

