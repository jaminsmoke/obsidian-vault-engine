---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_GET_IMMUTABLE_RELEASES_SETTINGS"
nombre: "Get immutable releases settings for an organization"
familia: "Releases y tags"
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
estado: "completado"
aliases:
  - "Get immutable releases settings for an organization"
---

# Get immutable releases settings for an organization

Tool `GITHUB_ORGS_GET_IMMUTABLE_RELEASES_SETTINGS` · lectura · Releases y tags.

## Ficha

- **Bloques compatibles**: `value`, `fields`
- **Recomendado**: `value` para ver qué repositorios están forzados
- **Limitaciones**: Necesita `org` y permisos de administración de la organización (`admin:org` o `repo`).

## Política de releases inmutables

```composio
type: value
tool: GITHUB_ORGS_GET_IMMUTABLE_RELEASES_SETTINGS
path: enforced_repositories
label: Repositorios con releases inmutables
refresh: manual
args:
  org: SiberIA-Solutions
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_ORGS_GET_IMMUTABLE_RELEASES_SETTINGS
label: Formulario compatible
description: Mismos argumentos que el ejemplo, con campos editables.
submit: Ejecutar
fields:
- key: org
  label: Org
  default: SiberIA-Solutions
  required: true
```
