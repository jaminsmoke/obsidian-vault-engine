---
tags:
  - composio
  - github-tool
slug: "GITHUB_AUTH_USER_DOCKER_CONFLICT_PACKAGES_LIST"
nombre: "Paquetes en conflicto por la migración de Docker"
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
  - "Paquetes en conflicto por la migración de Docker"
---

# Paquetes en conflicto por la migración de Docker

Tool `GITHUB_AUTH_USER_DOCKER_CONFLICT_PACKAGES_LIST` · lectura · Paquetes.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AUTH_USER_DOCKER_CONFLICT_PACKAGES_LIST`
- **Familia**: Paquetes
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la conexión tenga el scope de paquetes
- **Limitaciones**: El endpoint está retirado: el registro Docker de GitHub Packages se deprecó el 24 de febrero de 2025 y la respuesta lo dice (`deprecated: true`, «Package migration for docker is no longer supported»). No hay datos que mostrar ni forma de ejecutarlo.

Sin ejemplo: el endpoint de migración de Docker está retirado desde febrero de 2025.
