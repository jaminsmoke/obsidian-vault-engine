---
tags:
  - composio
  - github-tool
slug: "GITHUB_PKGS_LIST_DOCKER_MIGRATION_CONFLICT_PKGS_FOR_USER"
nombre: "Conflictos de Docker al migrar (usuario)"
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
  - "Conflictos de Docker al migrar (usuario)"
---

# Conflictos de Docker al migrar (usuario)

Tool `GITHUB_PKGS_LIST_DOCKER_MIGRATION_CONFLICT_PKGS_FOR_USER` · lectura · Migraciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_PKGS_LIST_DOCKER_MIGRATION_CONFLICT_PKGS_FOR_USER`
- **Familia**: Migraciones
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con el primer paquete en conflicto
- **Limitaciones**: Responde 400 «Package migration for docker is no longer supported. Please contact support for assistance.» en `/users/jaminsmoke/docker/conflicts`: GitHub retiró la migración de paquetes Docker, así que la tool no puede devolver datos en ninguna cuenta.

Listaba los paquetes de un usuario que entraban en conflicto al migrar de Docker a Container registry.

Sin ejemplo: el endpoint de migración de Docker está retirado y responde 400.

