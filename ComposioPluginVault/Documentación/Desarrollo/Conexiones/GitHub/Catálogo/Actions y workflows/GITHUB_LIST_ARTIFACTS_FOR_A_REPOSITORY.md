---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_ARTIFACTS_FOR_A_REPOSITORY"
nombre: "List artifacts for a repository"
familia: "Actions y workflows"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - table
  - value
  - list
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Artefactos"
---

# Artefactos del repositorio

Tool `GITHUB_LIST_ARTIFACTS_FOR_A_REPOSITORY` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_ARTIFACTS_FOR_A_REPOSITORY`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `table`, `value`, `list`, `button`, `actions`, `form`
- **Recomendado**: `table` con las columnas del recurso
- **Limitaciones**: `Freemings` acumula 7 artefactos `capturas-diff`. El enlace de cada fila apunta a la API y exige autenticación; para una URL firmada usa [[GITHUB_DOWNLOAD_AN_ARTIFACT]].

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_ARTIFACTS_FOR_A_REPOSITORY
path: artifacts
label: Artefactos
link: "{{archive_download_url}}"
limit: 10
empty: Sin artefactos.
refresh: manual
columns:
  - label: Nombre
    path: name
  - label: Bytes
    path: size_in_bytes
  - label: Caducado
    path: expired
  - label: Creado
    path: created_at
    format: date
args:
  owner: jaminsmoke
  repo: Freemings
  per_page: 10
```
