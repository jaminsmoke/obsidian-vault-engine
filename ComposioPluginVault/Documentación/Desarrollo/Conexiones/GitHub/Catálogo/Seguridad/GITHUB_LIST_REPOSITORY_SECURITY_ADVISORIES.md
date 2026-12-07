---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORY_SECURITY_ADVISORIES"
nombre: "List repository security advisories"
familia: "Seguridad"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - value
  - list
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Avisos del repositorio"
---

# Avisos de seguridad del repositorio

Tool `GITHUB_LIST_REPOSITORY_SECURITY_ADVISORIES` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORY_SECURITY_ADVISORIES`
- **Familia**: Seguridad
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con las columnas clave
- **Limitaciones**: Los 49 repositorios disponibles devuelven listas vacías: no hay avisos propios publicados.

> [!note] Respuesta verificada
> Los 49 repositorios disponibles devuelven listas vacías: no hay avisos propios publicados.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Avisos publicados por `jaminsmoke/PersonalBar`:

```composio
type: table
tool: GITHUB_LIST_REPOSITORY_SECURITY_ADVISORIES
path: advisories
label: Avisos del repositorio
limit: 10
empty: Sin avisos publicados.
refresh: manual
columns:
  - label: GHSA
    path: ghsa_id
  - label: Gravedad
    path: severity
  - label: Resumen
    path: summary
    format: line
  - label: Estado
    path: state
args:
  owner: jaminsmoke
  repo: PersonalBar
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_REPOSITORY_SECURITY_ADVISORIES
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
args:
  owner: jaminsmoke
  repo: PersonalBar
```
