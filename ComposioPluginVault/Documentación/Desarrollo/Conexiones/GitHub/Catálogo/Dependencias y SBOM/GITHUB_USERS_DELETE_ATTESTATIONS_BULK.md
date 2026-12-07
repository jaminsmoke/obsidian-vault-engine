---
tags:
  - composio
  - github-tool
slug: "GITHUB_USERS_DELETE_ATTESTATIONS_BULK"
nombre: "Borrar atestaciones de un usuario en lote"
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
  - "Borrar atestaciones de un usuario en lote"
---

# Borrar atestaciones de un usuario en lote

Tool `GITHUB_USERS_DELETE_ATTESTATIONS_BULK` · escritura · Dependencias y SBOM.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_USERS_DELETE_ATTESTATIONS_BULK`
- **Familia**: Dependencias y SBOM
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Acepta ids o digests en `args`; la lista vacía no borra nada y responde igual.

Elimina varias atestaciones de una cuenta en una sola llamada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_USERS_DELETE_ATTESTATIONS_BULK
label: Borrar atestaciones de un usuario en lote
description: Elimina varias atestaciones de una cuenta en una sola llamada.
submit: Borrar en lote
result: notice
fields:
  - key: username
    label: "Usuario"
    required: true
    default: "jaminsmoke"
args:
  attestation_ids:
    - 123456
```

> [!danger] Escritura destructiva
> Borra en bloque la procedencia de varios artefactos. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
