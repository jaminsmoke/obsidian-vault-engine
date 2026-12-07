---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_LIST_ATTESTATIONS_BULK"
nombre: "Atestaciones de organización por lote"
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
  - "Atestaciones de organización por lote"
---

# Atestaciones de organización por lote

Tool `GITHUB_ORGS_LIST_ATTESTATIONS_BULK` · lectura · Dependencias y SBOM.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_LIST_ATTESTATIONS_BULK`
- **Familia**: Dependencias y SBOM
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `list` cuando la organización tenga atestaciones
- **Limitaciones**: Responde 404 y además la tool construye mal la petición: llama a `/orgs/SiberIA-Solutions/attestations/bulk-list?per_page=30` sin incluir los `subject_digests`, que la API espera en el cuerpo de un POST. Aun con atestaciones no podría devolverlas.

Consulta en una sola llamada las atestaciones de organización de varios digests.

Sin ejemplo: la API responde 404 y la petición no llega a enviar los digests.

