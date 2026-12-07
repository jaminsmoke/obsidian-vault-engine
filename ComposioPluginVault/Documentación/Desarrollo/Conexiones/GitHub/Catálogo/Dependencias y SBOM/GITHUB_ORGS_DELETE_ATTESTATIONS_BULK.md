---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_DELETE_ATTESTATIONS_BULK"
nombre: "Borrar atestaciones en lote"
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
  - "Borrar atestaciones en lote"
---

# Borrar atestaciones en lote

Tool `GITHUB_ORGS_DELETE_ATTESTATIONS_BULK` · escritura · Dependencias y SBOM.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_DELETE_ATTESTATIONS_BULK`
- **Familia**: Dependencias y SBOM
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`. Acepta ids **o** digests en `args`, no ambos; las listas no caben en un formulario.

Elimina varias atestaciones de la organización de una vez.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ORGS_DELETE_ATTESTATIONS_BULK
label: Borrar atestaciones en lote
description: Elimina varias atestaciones de la organización de una vez.
submit: Borrar en lote
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
args:
  subject_digests:
    - "sha256:0000000000000000000000000000000000000000000000000000000000000000"
```

> [!danger] Escritura destructiva
> Un lote mal formado puede borrar la procedencia de varios artefactos. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
