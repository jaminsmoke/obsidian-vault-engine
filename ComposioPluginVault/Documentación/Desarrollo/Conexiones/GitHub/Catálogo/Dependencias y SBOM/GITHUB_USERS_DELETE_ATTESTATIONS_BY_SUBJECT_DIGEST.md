---
tags:
  - composio
  - github-tool
slug: "GITHUB_USERS_DELETE_ATTESTATIONS_BY_SUBJECT_DIGEST"
nombre: "Borrar atestaciones de un usuario por digest"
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
  - "Borrar atestaciones de un usuario por digest"
---

# Borrar atestaciones de un usuario por digest

Tool `GITHUB_USERS_DELETE_ATTESTATIONS_BY_SUBJECT_DIGEST` · escritura · Dependencias y SBOM.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_USERS_DELETE_ATTESTATIONS_BY_SUBJECT_DIGEST`
- **Familia**: Dependencias y SBOM
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Borra todas las atestaciones del digest en los repositorios del usuario; el digest no se valida antes de borrar.

Elimina las atestaciones de un artefacto de una cuenta por digest.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_USERS_DELETE_ATTESTATIONS_BY_SUBJECT_DIGEST
label: Borrar atestaciones de un usuario por digest
description: Elimina las atestaciones de un artefacto de una cuenta por digest.
submit: Borrar atestaciones
result: notice
fields:
  - key: username
    label: "Usuario"
    required: true
    default: "jaminsmoke"
  - key: subject_digest
    label: "Digest del sujeto"
    required: true
    default: "sha256:0000000000000000000000000000000000000000000000000000000000000000"
```

> [!danger] Escritura destructiva
> Afecta a todas las atestaciones de ese digest en la cuenta. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
