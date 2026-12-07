---
tags:
  - composio
  - github-tool
slug: "GITHUB_MIGRATIONS_GET_ARCHIVE_FOR_AUTHENTICATED_USER"
nombre: "Archivo de una migración del usuario"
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
  - "Archivo de una migración del usuario"
---

# Archivo de una migración del usuario

Tool `GITHUB_MIGRATIONS_GET_ARCHIVE_FOR_AUTHENTICATED_USER` · lectura · Migraciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_MIGRATIONS_GET_ARCHIVE_FOR_AUTHENTICATED_USER`
- **Familia**: Migraciones
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `value` o `button` con la URL de descarga cuando exista el archivo
- **Limitaciones**: Con `migration_id: "1"` responde 404 «Not Found» en `/user/migrations/1/archive`: la migración no existe, así que no hay archivo que descargar.

Obtiene la URL de descarga del archivo de una migración de usuario ya exportada.

Sin ejemplo: no existe la migración `1` y la API responde 404.

