---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_RELEASES"
nombre: "List releases"
familia: "Releases y tags"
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
  - "Releases"
---

# Releases

Tool `GITHUB_LIST_RELEASES` · lectura · Releases y tags.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_RELEASES`
- **Familia**: Actividad
- **Bloques compatibles**: `table`, `list`, `button`, `actions`
- **Recomendado**: `table` con etiqueta enlazada
- **Limitaciones**: Necesita `owner`/`repo`. La lista va en `details`, no en `releases`. `draft` es booleano y se muestra crudo.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.


Releases de `jaminsmoke/Freemings`:

```composio
type: table
tool: GITHUB_LIST_RELEASES
path: details
label: Releases
link: "{{html_url}}"
limit: 10
empty: Sin releases.
refresh: manual
columns:
  - label: Etiqueta
    path: tag_name
    link: true
  - label: Nombre
    path: name
  - label: Borrador
    path: draft
    format: boolean
  - label: Publicada
    path: published_at
    format: date
args:
  owner: jaminsmoke
  repo: Freemings
  per_page: 10
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_RELEASES
label: Formulario compatible
description: Mismos argumentos que el ejemplo, con campos editables.
submit: Ejecutar
fields:
- key: owner
  label: Propietario
  default: jaminsmoke
  required: true
- key: repo
  label: Repositorio
  default: Freemings
  required: true
- key: per_page
  label: Resultados por página
  type: number
  default: 10
args:
  per_page: 10
```
