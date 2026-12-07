---
tags:
  - composio
  - github-tool
slug: "GITHUB_SECURITY_ADVISORIES_LIST_REPOSITORY_ADVISORY_COMMENTS"
nombre: "Listar los comentarios de un aviso de seguridad"
familia: "Seguridad"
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
  - "Listar los comentarios de un aviso de seguridad"
---

# Listar los comentarios de un aviso de seguridad

Tool `GITHUB_SECURITY_ADVISORIES_LIST_REPOSITORY_ADVISORY_COMMENTS` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SECURITY_ADVISORIES_LIST_REPOSITORY_ADVISORY_COMMENTS`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin comentarios devuelve `{ "details": [] }`.

Lista los comentarios de un aviso de seguridad de repositorio.

> [!note] Respuesta verificada
> Con `GHSA-gvqc-mv2v-9hrv` devuelve `{ "details": [] }`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SECURITY_ADVISORIES_LIST_REPOSITORY_ADVISORY_COMMENTS
label: Listar los comentarios de un aviso de seguridad
description: Lista los comentarios de un aviso de seguridad de repositorio.
submit: Listar comentarios
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "composio-public"
  - key: ghsa_id
    label: "ID GHSA"
    required: true
    default: "GHSA-gvqc-mv2v-9hrv"

```
