---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_REPOSITORY_README_FOR_A_DIRECTORY"
nombre: "Get a repository readme for a directory"
familia: "Contenido y archivos"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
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
  - "README de un directorio"
---

# README de un directorio

Tool `GITHUB_GET_A_REPOSITORY_README_FOR_A_DIRECTORY` · lectura · Contenido y archivos.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_A_REPOSITORY_README_FOR_A_DIRECTORY`
- **Familia**: Contenido y archivos
- **Bloques compatibles**: `fields`, `value`, `form`
- **Recomendado**: `fields` con nombre, ruta, tamaño y enlace
- **Limitaciones**: Solo lee. La respuesta es el README del directorio, no un listado de archivos. El contenido llega en base64.

```composio
type: fields
tool: GITHUB_GET_A_REPOSITORY_README_FOR_A_DIRECTORY
label: README de content
refresh: manual
props:
  - path: content.name
    label: Nombre
  - path: content.path
    label: Ruta
  - path: content.size
    label: Tamaño
    format: number
  - path: content.html_url
    label: Enlace
    format: link
args:
  owner: github
  repo: docs
  dir: content
  ref: main
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_GET_A_REPOSITORY_README_FOR_A_DIRECTORY
label: README de un directorio
submit: Consultar
fields:
- key: dir
  label: Directorio
  default: content
  required: true
- key: ref
  label: Rama o tag
  default: main
args:
  owner: github
  repo: docs
```
