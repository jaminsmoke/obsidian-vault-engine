---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_GLOBAL_SECURITY_ADVISORIES"
nombre: "List global security advisories"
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
  - "Avisos globales"
---

# Avisos de seguridad globales

Tool `GITHUB_LIST_GLOBAL_SECURITY_ADVISORIES` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_GLOBAL_SECURITY_ADVISORIES`
- **Familia**: Seguridad
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con las columnas clave
- **Limitaciones**: No necesita argumentos obligatorios; `per_page` limita la página (cinco filas en el ejemplo).

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Últimos avisos publicados en el catálogo global:

```composio
type: table
tool: GITHUB_LIST_GLOBAL_SECURITY_ADVISORIES
path: advisories
label: Avisos de seguridad
limit: 5
empty: Sin avisos.
refresh: manual
columns:
  - label: GHSA
    path: ghsa_id
  - label: Gravedad
    path: severity
  - label: Resumen
    path: summary
    format: line
  - label: Publicado
    path: published_at
    format: date
  - label: Enlace
    path: html_url
    format: link
args:
  per_page: 5
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_GLOBAL_SECURITY_ADVISORIES
label: Formulario compatible
description: Mismos argumentos que el ejemplo, con campos editables.
submit: Ejecutar
fields:
- key: per_page
  label: Resultados por página
  default: 5
  required: true
  type: number
args:
  per_page: 5
```
