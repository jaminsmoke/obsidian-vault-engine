---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_RAW_REPOSITORY_CONTENT"
nombre: "Get Raw Repository Content"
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
  - "Contenido raw de un archivo"
---

# Contenido raw de un archivo

Tool `GITHUB_GET_RAW_REPOSITORY_CONTENT` · lectura · Contenido y archivos.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_RAW_REPOSITORY_CONTENT`
- **Familia**: Contenido y archivos
- **Bloques compatibles**: `fields`, `value`, `form`
- **Recomendado**: `fields` con nombre, tipo y enlace de descarga
- **Limitaciones**: Solo lee. La tool devuelve una URL temporal de S3 dentro de `content.s3url`; caduca y no sirve como enlace permanente.

> [!note] Respuesta verificada
> Solo lee.

```composio
type: fields
tool: GITHUB_GET_RAW_REPOSITORY_CONTENT
label: README en raw
refresh: manual
props:
  - path: content.name
    label: Nombre
  - path: content.mimetype
    label: Tipo MIME
  - path: content.s3url
    label: Descarga temporal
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
tool: GITHUB_GET_RAW_REPOSITORY_CONTENT
label: Contenido raw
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
