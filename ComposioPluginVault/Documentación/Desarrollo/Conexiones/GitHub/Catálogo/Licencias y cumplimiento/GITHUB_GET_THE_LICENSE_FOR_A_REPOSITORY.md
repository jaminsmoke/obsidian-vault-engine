---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_THE_LICENSE_FOR_A_REPOSITORY"
nombre: "Get the license for a repository"
familia: "Licencias y cumplimiento"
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
  - "Licencia de un repositorio"
---

# Licencia de un repositorio

Tool `GITHUB_GET_THE_LICENSE_FOR_A_REPOSITORY` · lectura · Licencias y cumplimiento.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_THE_LICENSE_FOR_A_REPOSITORY`
- **Familia**: Licencias y cumplimiento
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con archivo, licencia detectada y enlace
- **Limitaciones**: Devuelve el archivo de licencia detectado, no solo el identificador: `content` llega en base64 (1.448 caracteres para `LICENSE` de este repositorio) y `license` es el objeto del catálogo. Si el repositorio no tiene licencia, la tool falla con `404`. `ref` es opcional.

> [!note] Respuesta verificada
> Devuelve el archivo de licencia detectado, no solo el identificador: content llega en base64 (1.448 caracteres para LICENSE de este repositorio) y license es el objeto del catálogo.

```composio
type: fields
tool: GITHUB_GET_THE_LICENSE_FOR_A_REPOSITORY
label: Licencia del repositorio
refresh: manual
props:
  - path: name
    label: Archivo
  - path: path
    label: Ruta
  - path: size
    label: Tamaño
    format: number
  - path: license.name
    label: Licencia
  - path: license.spdx_id
    label: SPDX
  - path: html_url
    label: Enlace
    format: link
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```
