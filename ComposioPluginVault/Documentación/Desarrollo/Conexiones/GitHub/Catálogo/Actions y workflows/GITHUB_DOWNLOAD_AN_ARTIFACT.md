---
tags:
  - composio
  - github-tool
slug: "GITHUB_DOWNLOAD_AN_ARTIFACT"
nombre: "Download an artifact"
familia: "Actions y workflows"
tipo: "lectura"
bloque_recomendado:
  - value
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
  - "Descargar artefacto"
---

# Descargar un artefacto

Tool `GITHUB_DOWNLOAD_AN_ARTIFACT` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DOWNLOAD_AN_ARTIFACT`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `value` con el dato principal
- **Limitaciones**: La respuesta trae `artifact_file.s3url` y `artifact_name`, no el ZIP; la URL caduca en una hora. El artefacto debe seguir sin caducar.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: value
tool: GITHUB_DOWNLOAD_AN_ARTIFACT
path: artifact_file.s3url
label: Descarga del artefacto
format: link
refresh: manual
args:
  owner: jaminsmoke
  repo: Freemings
  artifact_id: "15736910630"
  archive_format: zip
```
