---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_CREATE_ARTIFACT_STORAGE_RECORD"
nombre: "Registrar el almacenamiento de un artefacto"
familia: "Actions y workflows"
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
  - "Registrar el almacenamiento de un artefacto"
---

# Registrar el almacenamiento de un artefacto

Tool `GITHUB_ORGS_CREATE_ARTIFACT_STORAGE_RECORD` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_CREATE_ARTIFACT_STORAGE_RECORD`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que respondería 403. Requiere `digest` y `registry_url`; `status` puede ser `active`, `eol` o `deleted`. `tags` va en `args`.

Crea el registro de almacenamiento de un artefacto en la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ORGS_CREATE_ARTIFACT_STORAGE_RECORD
label: Registrar el almacenamiento de un artefacto
description: Crea el registro de almacenamiento de un artefacto en la organización.
submit: Crear registro
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: name
    label: "Nombre del artefacto"
    required: true
    default: "app"
  - key: digest
    label: "Digest"
    required: true
    default: "sha256:0000000000000000000000000000000000000000000000000000000000000000"
  - key: registry_url
    label: "URL del registro"
    required: true
    default: "ghcr.io/siberia-solutions/app"
  - key: path
    label: "Ruta"
  - key: version
    label: "Versión"
  - key: status
    label: "Estado"
    type: select
    options:
      - "active"
      - "eol"
      - "deleted"
    required: true
    default: "active"
  - key: github_repository
    label: "Repositorio"
    default: "jaminsmoke/obsidian-composio-tools"
```

> [!warning] Escritura
> El registro declara dónde vive el artefacto y desde cuándo está obsoleto. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
