---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_DISABLE_SEL_REPO_IMMUTABLE_RELEASES_ORG"
nombre: "Quitar un repositorio de releases inmutables"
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
  - "Quitar un repositorio de releases inmutables"
---

# Quitar un repositorio de releases inmutables

Tool `GITHUB_ORGS_DISABLE_SEL_REPO_IMMUTABLE_RELEASES_ORG` · escritura · Releases y tags.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_DISABLE_SEL_REPO_IMMUTABLE_RELEASES_ORG`
- **Familia**: Releases y tags
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`. Retira el repositorio de la lista seleccionada; si la política es `all`, hay que cambiarla antes.

Excluye un repositorio de la política de releases inmutables de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ORGS_DISABLE_SEL_REPO_IMMUTABLE_RELEASES_ORG
label: Quitar un repositorio de releases inmutables
description: Excluye un repositorio de la política de releases inmutables de la organización.
submit: Quitar repositorio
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

> [!danger] Escritura
> Destructiva para la garantía: ese repositorio deja de tener releases inmutables. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
