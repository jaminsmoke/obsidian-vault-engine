---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_SECURITY_ADVISORIES_GRAPHQL"
nombre: "List security advisories (GraphQL)"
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
  - "Avisos GraphQL"
---

# Avisos de seguridad (GraphQL)

Tool `GITHUB_LIST_SECURITY_ADVISORIES_GRAPHQL` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_SECURITY_ADVISORIES_GRAPHQL`
- **Familia**: Seguridad
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con las columnas clave
- **Limitaciones**: Devuelve la forma GraphQL: los nodos viven en `data.securityAdvisories.nodes`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Cinco avisos del catálogo global vía GraphQL:

```composio
type: table
tool: GITHUB_LIST_SECURITY_ADVISORIES_GRAPHQL
path: data.securityAdvisories.nodes
label: Avisos de seguridad
limit: 5
empty: Sin avisos.
refresh: manual
columns:
  - label: GHSA
    path: ghsaId
  - label: Gravedad
    path: severity
  - label: Resumen
    path: summary
    format: line
  - label: Publicado
    path: publishedAt
    format: date
  - label: Enlace
    path: permalink
    format: link
args:
  first: 5
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_SECURITY_ADVISORIES_GRAPHQL
label: Formulario compatible
description: Mismos argumentos que el ejemplo, con campos editables.
submit: Ejecutar
fields:
- key: first
  label: Resultados
  default: 5
  required: true
  type: number
args:
  first: 5
```
