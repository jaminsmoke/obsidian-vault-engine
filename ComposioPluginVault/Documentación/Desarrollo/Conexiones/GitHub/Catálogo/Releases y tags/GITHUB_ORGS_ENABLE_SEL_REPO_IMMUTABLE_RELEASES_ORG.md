---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_ENABLE_SEL_REPO_IMMUTABLE_RELEASES_ORG"
nombre: "Añadir un repositorio a releases inmutables"
familia: "Releases y tags"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - form
  - actions
  - button
  - value
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Añadir un repositorio a releases inmutables"
---

# Añadir un repositorio a releases inmutables

Tool `GITHUB_ORGS_ENABLE_SEL_REPO_IMMUTABLE_RELEASES_ORG` · escritura · Releases y tags.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_ENABLE_SEL_REPO_IMMUTABLE_RELEASES_ORG`
- **Familia**: Releases y tags
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`. `repository_id` es el id numérico del repositorio en texto; la política de la organización debe permitir selección.

Incluye un repositorio concreto en la política de releases inmutables de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ORGS_ENABLE_SEL_REPO_IMMUTABLE_RELEASES_ORG
label: Añadir un repositorio a releases inmutables
description: Incluye un repositorio concreto en la política de releases inmutables de la organización.
submit: Añadir repositorio
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: repository_id
    label: "ID del repositorio"
    required: true
```

> [!warning] Escritura
> Bloquea la edición de releases publicadas en ese repositorio. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
