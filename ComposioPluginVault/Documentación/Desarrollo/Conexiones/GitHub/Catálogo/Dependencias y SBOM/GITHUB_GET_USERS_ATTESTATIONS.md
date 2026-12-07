---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_USERS_ATTESTATIONS"
nombre: "Listar atestaciones de un usuario"
familia: "Dependencias y SBOM"
tipo: "lectura"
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
  - "Listar atestaciones de un usuario"
---

# Listar atestaciones de un usuario

Tool `GITHUB_GET_USERS_ATTESTATIONS` · lectura · Dependencias y SBOM.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_USERS_ATTESTATIONS`
- **Familia**: Dependencias y SBOM
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Exige el `subject_digest` exacto (`sha256:…`); solo devuelve atestaciones de repositorios del usuario.

Lista las atestaciones de artefactos de una cuenta para un digest.

> [!note] Respuesta verificada
> Para `jaminsmoke` con un digest de prueba devuelve `{ "attestations": [] }`: la cuenta no tiene atestaciones.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_GET_USERS_ATTESTATIONS
label: Listar atestaciones de un usuario
description: Lista las atestaciones de artefactos de una cuenta para un digest.
submit: Listar atestaciones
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
  - key: per_page
    label: "Resultados por página"
    type: number
    default: "30"
```
