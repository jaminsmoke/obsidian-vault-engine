---
tags:
  - composio
  - github-tool
slug: "GITHUB_PKGS_LIST_DOCKER_MIGRATION_CONFLICT_PKGS_FOR_ORG"
nombre: "Conflictos de Docker al migrar (organización)"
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
  - "Conflictos de Docker al migrar (organización)"
---

# Conflictos de Docker al migrar (organización)

Tool `GITHUB_PKGS_LIST_DOCKER_MIGRATION_CONFLICT_PKGS_FOR_ORG` · lectura · Migraciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_PKGS_LIST_DOCKER_MIGRATION_CONFLICT_PKGS_FOR_ORG`
- **Familia**: Migraciones
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con el primer paquete en conflicto
- **Limitaciones**: Responde 400 con el mismo mensaje en `/orgs/SiberIA-Solutions/docker/conflicts`: el endpoint de conflictos de Docker está retirado para usuarios y organizaciones por igual.

Listaba los paquetes de una organización que entraban en conflicto al migrar de Docker a Container registry.

Sin ejemplo: el endpoint de migración de Docker está retirado y responde 400.

