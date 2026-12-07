---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_TAG"
nombre: "Get a tag"
familia: "Releases y tags"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - value
  - fields
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - chart
  - timeline
estado: "completado"
aliases:
  - "Get a tag"
---

# Get a tag

Tool `GITHUB_GET_A_TAG` · lectura · Releases y tags.

## Ficha

- **Bloques compatibles**: `fields`, `value`, `table`, `button`, `actions`
- **Recomendado**: `fields` para un tag anotado
- **Limitaciones**: Necesita el SHA del **objeto tag**, no el SHA del commit. GitHub solo devuelve tags anotados en este endpoint; los tags ligeros no tienen objeto propio. El ejemplo usa un tag anotado de `git/git`.

## Tag anotado

```composio
type: fields
tool: GITHUB_GET_A_TAG
label: Tag v2.47.0
refresh: manual
props:
  - path: tag
    label: Etiqueta
  - path: object.type
    label: Tipo
  - path: tagger.name
    label: Autor
  - path: message
    label: Mensaje
    format: line
args:
  owner: git
  repo: git
  tag_sha: 4ec4435df758668055cc904ef64c275bc8d1089b
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_GET_A_TAG
label: Formulario compatible
description: Mismos argumentos que el ejemplo, con campos editables.
submit: Ejecutar
fields:
- key: owner
  label: Propietario
  default: git
  required: true
- key: repo
  label: Repositorio
  default: git
  required: true
- key: tag_sha
  label: Tag sha
  default: 4ec4435df758668055cc904ef64c275bc8d1089b
  required: true
```
