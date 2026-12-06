---
tags:
  - composio
  - github-tool
slug: "GITHUB_SECURITY_ADVISORIES_LIST_ORG_REPOSITORY_ADVISORIES"
nombre: "List repository security advisories for an organization"
familia: "Seguridad"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - value
  - list
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Avisos (organización)"
---

# Avisos de seguridad de la organización

Tool `GITHUB_SECURITY_ADVISORIES_LIST_ORG_REPOSITORY_ADVISORIES` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SECURITY_ADVISORIES_LIST_ORG_REPOSITORY_ADVISORIES`
- **Familia**: Seguridad
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con las columnas clave
- **Limitaciones**: La organización no tiene avisos de seguridad de repositorio publicados.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Avisos de seguridad de los repositorios de `SiberIA-Solutions`:

```composio
type: table
tool: GITHUB_SECURITY_ADVISORIES_LIST_ORG_REPOSITORY_ADVISORIES
path: details
label: Avisos de seguridad
limit: 10
empty: Sin avisos en la organización.
refresh: manual
columns:
  - label: GHSA
    path: ghsa_id
  - label: Gravedad
    path: severity
  - label: Resumen
    path: summary
    format: line
args:
  org: SiberIA-Solutions
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_SECURITY_ADVISORIES_LIST_ORG_REPOSITORY_ADVISORIES
label: Formulario compatible
description: Mismos argumentos que el ejemplo, con campos editables.
submit: Ejecutar
fields:
- key: org
  label: Organización
  default: "SiberIA-Solutions"
  required: true
args:
  org: SiberIA-Solutions
```
