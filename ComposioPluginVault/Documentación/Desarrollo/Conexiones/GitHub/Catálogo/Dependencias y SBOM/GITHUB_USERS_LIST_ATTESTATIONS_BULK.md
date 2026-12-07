---
tags:
  - composio
  - github-tool
slug: "GITHUB_USERS_LIST_ATTESTATIONS_BULK"
nombre: "Atestaciones de cuenta por lote"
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
  - "Atestaciones de cuenta por lote"
---

# Atestaciones de cuenta por lote

Tool `GITHUB_USERS_LIST_ATTESTATIONS_BULK` · lectura · Dependencias y SBOM.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_USERS_LIST_ATTESTATIONS_BULK`
- **Familia**: Dependencias y SBOM
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `list` cuando la cuenta tenga atestaciones
- **Limitaciones**: Responde 404 en `/users/jaminsmoke/attestations/bulk-list?per_page=30` con el mismo defecto que la variante de organización: los `subject_digests` no viajan en la petición, y la API los espera en el cuerpo de un POST.

Consulta en una sola llamada las atestaciones de una cuenta para varios digests.

Sin ejemplo: la API responde 404 y la petición no llega a enviar los digests.

