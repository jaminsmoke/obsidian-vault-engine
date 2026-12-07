---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_DELETE_ATTESTATIONS_BY_ID"
nombre: "Borrar una atestación por ID"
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
  - "Borrar una atestación por ID"
---

# Borrar una atestación por ID

Tool `GITHUB_ORGS_DELETE_ATTESTATIONS_BY_ID` · escritura · Dependencias y SBOM.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_DELETE_ATTESTATIONS_BY_ID`
- **Familia**: Dependencias y SBOM
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas, no hay atestaciones y falta `admin:org`. Borra una sola atestación de un repositorio de la organización por su id numérico.

Elimina una atestación de artefacto de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ORGS_DELETE_ATTESTATIONS_BY_ID
label: Borrar una atestación por ID
description: Elimina una atestación de artefacto de la organización.
submit: Borrar atestación
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: attestation_id
    label: "ID de la atestación"
    type: number
    required: true
    default: "123456"
```

> [!danger] Escritura destructiva
> Se pierde la prueba de procedencia de ese artefacto; no se puede regenerar sin volver a firmarlo. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
