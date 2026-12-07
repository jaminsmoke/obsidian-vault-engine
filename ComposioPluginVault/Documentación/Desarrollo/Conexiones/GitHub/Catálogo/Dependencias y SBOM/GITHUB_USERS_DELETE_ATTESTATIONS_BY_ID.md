---
tags:
  - composio
  - github-tool
slug: "GITHUB_USERS_DELETE_ATTESTATIONS_BY_ID"
nombre: "Borrar una atestación de un usuario"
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
  - "Borrar una atestación de un usuario"
---

# Borrar una atestación de un usuario

Tool `GITHUB_USERS_DELETE_ATTESTATIONS_BY_ID` · escritura · Dependencias y SBOM.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_USERS_DELETE_ATTESTATIONS_BY_ID`
- **Familia**: Dependencias y SBOM
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y no hay atestaciones. `attestation_id` va como texto; el repositorio debe pertenecer al usuario indicado.

Elimina una atestación de un repositorio de una cuenta.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_USERS_DELETE_ATTESTATIONS_BY_ID
label: Borrar una atestación de un usuario
description: Elimina una atestación de un repositorio de una cuenta.
submit: Borrar atestación
result: notice
fields:
  - key: username
    label: "Usuario"
    required: true
    default: "jaminsmoke"
  - key: attestation_id
    label: "ID de la atestación"
    required: true
    default: "123456"
```

> [!danger] Escritura destructiva
> Se pierde la prueba de procedencia del artefacto. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
