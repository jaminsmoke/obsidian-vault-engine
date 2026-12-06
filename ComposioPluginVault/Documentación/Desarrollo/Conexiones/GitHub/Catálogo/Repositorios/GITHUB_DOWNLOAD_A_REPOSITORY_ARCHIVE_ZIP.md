---
tags:
  - composio
  - github-tool
slug: "GITHUB_DOWNLOAD_A_REPOSITORY_ARCHIVE_ZIP"
nombre: "Download a repository archive ZIP"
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
  - "Descargar archivo .zip del repositorio"
---

# Descargar archivo .zip del repositorio

Tool `GITHUB_DOWNLOAD_A_REPOSITORY_ARCHIVE_ZIP` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DOWNLOAD_A_REPOSITORY_ARCHIVE_ZIP`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `value`
- **Limitaciones**: La respuesta trae una redirección (`headers.location`), no el archivo binario.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: value
tool: GITHUB_DOWNLOAD_A_REPOSITORY_ARCHIVE_ZIP
path: headers.location
label: Archivo .zip
format: link
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  ref: main
```
