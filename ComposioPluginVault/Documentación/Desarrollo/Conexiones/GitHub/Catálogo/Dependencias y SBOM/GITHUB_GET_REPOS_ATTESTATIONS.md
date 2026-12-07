---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_REPOS_ATTESTATIONS"
nombre: "Atestaciones de un repositorio"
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
  - "Atestaciones de un repositorio"
---

# Atestaciones de un repositorio

Tool `GITHUB_GET_REPOS_ATTESTATIONS` · lectura · Dependencias y SBOM.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_REPOS_ATTESTATIONS`
- **Familia**: Dependencias y SBOM
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando el repositorio publique atestaciones
- **Limitaciones**: Devuelve 404 para el digest `aeed19e…` en `PersonalBar`: el repositorio no publica atestaciones de procedencia y el endpoint solo responde con artefactos atestados.

Lista las atestaciones de procedencia que un repositorio publica para un digest.

Sin ejemplo: el repositorio no tiene atestaciones y la API responde 404.

