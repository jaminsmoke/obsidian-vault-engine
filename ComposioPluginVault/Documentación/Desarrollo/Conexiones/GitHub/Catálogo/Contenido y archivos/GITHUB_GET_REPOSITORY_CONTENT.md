---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_REPOSITORY_CONTENT"
nombre: "Get repository content"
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
  - "Contenido de un archivo"
---

# Contenido de un archivo

Tool `GITHUB_GET_REPOSITORY_CONTENT` · lectura · Contenido y archivos.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_REPOSITORY_CONTENT`
- **Familia**: Contenido y archivos
- **Bloques compatibles**: `fields`, `value`, `form`
- **Recomendado**: `fields` con nombre, ruta, tamaño y enlace
- **Limitaciones**: Solo lee. También sirve para listar un directorio; en ese caso `content` es una lista y los `fields` de archivo no aplican.

```composio
type: fields
tool: GITHUB_GET_REPOSITORY_CONTENT
label: README del repositorio
refresh: manual
props:
  - path: content.name
    label: Nombre
  - path: content.path
    label: Ruta
  - path: content.size
    label: Tamaño
    format: number
  - path: content.type
    label: Tipo
  - path: content.html_url
    label: Enlace
    format: link
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  path: README.md
  ref: main
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_GET_REPOSITORY_CONTENT
label: Contenido de un archivo
submit: Consultar
fields:
- key: path
  label: Ruta
  default: README.md
  required: true
- key: ref
  label: Rama o tag
  default: main
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```
