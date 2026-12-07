---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_CREATE_ARTIFACT_DEPLOYMENT_RECORD"
nombre: "Registrar un despliegue de artefacto"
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
  - "Registrar un despliegue de artefacto"
---

# Registrar un despliegue de artefacto

Tool `GITHUB_ORGS_CREATE_ARTIFACT_DEPLOYMENT_RECORD` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_CREATE_ARTIFACT_DEPLOYMENT_RECORD`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que respondería 403. Necesita `digest`, `deployment_name` y `logical_environment`; `tags` y `runtime_risks` son objetos y listas que van en `args`.

Crea el registro de despliegue de un artefacto en la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ORGS_CREATE_ARTIFACT_DEPLOYMENT_RECORD
label: Registrar un despliegue de artefacto
description: Crea el registro de despliegue de un artefacto en la organización.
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
  - key: status
    label: "Estado"
    type: select
    options:
      - "deployed"
      - "decommissioned"
    required: true
    default: "deployed"
  - key: logical_environment
    label: "Entorno lógico"
    required: true
    default: "produccion"
  - key: deployment_name
    label: "Nombre del despliegue"
    required: true
    default: "web-1"
  - key: version
    label: "Versión"
  - key: github_repository
    label: "Repositorio"
    default: "jaminsmoke/obsidian-composio-tools"
args:
  runtime_risks:
    - name: CVE-0000-0000
      risk: high
```

> [!warning] Escritura
> El registro alimenta el inventario de despliegues de la organización; un dato falso lo contamina. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
