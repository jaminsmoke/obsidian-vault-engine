---
tags:
  - composio
  - github-tool
slug: "GITHUB_MIGRATIONS_DOWNLOAD_ARCHIVE_FOR_ORG"
nombre: "Archivo de una migración de organización"
familia: "Migraciones"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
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
  - "Archivo de una migración de organización"
---

# Archivo de una migración de organización

Tool `GITHUB_MIGRATIONS_DOWNLOAD_ARCHIVE_FOR_ORG` · lectura · Migraciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_MIGRATIONS_DOWNLOAD_ARCHIVE_FOR_ORG`
- **Familia**: Migraciones
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `value` o `button` con la URL de descarga cuando exista el archivo
- **Limitaciones**: Responde 403 «Authorization failed…» en `/orgs/SiberIA-Solutions/migrations/1/archive`, el mismo bloqueo que el resto de lecturas de migración de organización.

Obtiene la URL de descarga del archivo de una migración de organización ya exportada.

Sin ejemplo: sin autorización para migraciones de organización no hay archivo que descargar.

