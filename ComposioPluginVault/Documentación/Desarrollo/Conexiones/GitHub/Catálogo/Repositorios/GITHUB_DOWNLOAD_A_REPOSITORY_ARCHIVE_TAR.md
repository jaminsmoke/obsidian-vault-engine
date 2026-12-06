---
tags:
  - composio
  - github-tool
slug: "GITHUB_DOWNLOAD_A_REPOSITORY_ARCHIVE_TAR"
nombre: "Download a repository tarball"
familia: "Repositorios"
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
  - "Descargar archivo .tar.gz del repositorio"
---

# Descargar archivo .tar.gz del repositorio

Tool `GITHUB_DOWNLOAD_A_REPOSITORY_ARCHIVE_TAR` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DOWNLOAD_A_REPOSITORY_ARCHIVE_TAR`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `value`
- **Limitaciones**: La respuesta trae una redirección (`headers.location`), no el archivo binario.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: value
tool: GITHUB_DOWNLOAD_A_REPOSITORY_ARCHIVE_TAR
path: headers.location
label: Archivo .tar.gz
format: link
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  ref: main
```
