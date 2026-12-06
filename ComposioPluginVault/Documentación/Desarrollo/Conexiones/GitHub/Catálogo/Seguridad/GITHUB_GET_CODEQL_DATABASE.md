---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_CODEQL_DATABASE"
nombre: "Get a CodeQL database for a repository"
familia: "Seguridad"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - value
  - fields
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "CodeQL"
---

# Base de datos CodeQL

Tool `GITHUB_GET_CODEQL_DATABASE` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_CODEQL_DATABASE`
- **Familia**: Seguridad
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos principales
- **Limitaciones**: Necesita `language` en un idioma que CodeQL haya analizado (`java`, `javascript`…).

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Base de datos de Java de `jaminsmoke/PersonalBar`:

```composio
type: fields
tool: GITHUB_GET_CODEQL_DATABASE
label: Base de datos CodeQL
refresh: manual
props:
  - path: name
    label: Nombre
  - path: language
    label: Lenguaje
  - path: id
    label: ID
  - path: size
    label: Tamaño (bytes)
    format: number
    decimals: 0
  - path: commit_oid
    label: Commit
    format: short
  - path: created_at
    label: Creada
    format: date
args:
  owner: jaminsmoke
  repo: PersonalBar
  language: java
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_GET_CODEQL_DATABASE
label: Formulario compatible
description: Mismos argumentos que el ejemplo, con campos editables.
submit: Ejecutar
fields:
- key: owner
  label: Propietario
  default: "jaminsmoke"
  required: true
- key: repo
  label: Repositorio
  default: "PersonalBar"
  required: true
- key: language
  label: Lenguaje
  default: "java"
  required: true
args:
  owner: jaminsmoke
  repo: PersonalBar
  language: java
```
