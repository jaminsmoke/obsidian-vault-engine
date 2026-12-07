---
tags:
  - composio
  - github-tool
slug: "GITHUB_REPOS_CREATE_ATTESTATION"
nombre: "Guardar una atestación"
familia: "Dependencias y SBOM"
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
  - "Guardar una atestación"
---

# Guardar una atestación

Tool `GITHUB_REPOS_CREATE_ATTESTATION` · escritura · Dependencias y SBOM.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REPOS_CREATE_ATTESTATION`
- **Familia**: Dependencias y SBOM
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y el repositorio no tiene atestaciones. `bundle` es el objeto JSON de la atestación (formato in-toto) y va en `args`; requiere permiso de escritura y un digest que exista.

Asocia una atestación de artefacto a un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REPOS_CREATE_ATTESTATION
label: Guardar una atestación
description: Asocia una atestación de artefacto a un repositorio.
submit: Guardar atestación
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "obsidian-composio-tools"
args:
  bundle:
    mediaType: application/vnd.dev.sigstore.bundle+json;version=0.3
    dsseEnvelope:
      payload: ""
      payloadType: application/vnd.in-toto+json
      signatures: []
```

> [!warning] Escritura
> Crea un registro de procedencia que se publica con el repositorio; una atestación falsa es peor que ninguna. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
