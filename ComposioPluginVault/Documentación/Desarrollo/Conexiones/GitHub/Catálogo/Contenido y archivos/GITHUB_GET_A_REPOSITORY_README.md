---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_REPOSITORY_README"
nombre: "Get a repository readme"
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
  - "README de un repositorio"
---

# README de un repositorio

Tool `GITHUB_GET_A_REPOSITORY_README` · lectura · Contenido y archivos.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_A_REPOSITORY_README`
- **Familia**: Contenido y archivos
- **Bloques compatibles**: `fields`, `value`, `form`
- **Recomendado**: `fields` con nombre, ruta, tamaño y enlace
- **Limitaciones**: Solo lee. El contenido llega en base64 dentro de `content.content`; la ficha muestra los metadatos y enlaza al archivo.

```composio
type: fields
tool: GITHUB_GET_A_REPOSITORY_README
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
  ref: main
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_GET_A_REPOSITORY_README
label: README de un repositorio
submit: Consultar
fields:
- key: ref
  label: Rama o tag
  default: main
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```
