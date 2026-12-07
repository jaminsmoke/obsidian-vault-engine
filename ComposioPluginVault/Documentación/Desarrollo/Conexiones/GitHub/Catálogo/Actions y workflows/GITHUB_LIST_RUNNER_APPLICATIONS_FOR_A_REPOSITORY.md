---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_RUNNER_APPLICATIONS_FOR_A_REPOSITORY"
nombre: "List runner applications for a repository"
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
  - "Descargas del runner"
---

# Descargas del runner (repositorio)

Tool `GITHUB_LIST_RUNNER_APPLICATIONS_FOR_A_REPOSITORY` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_RUNNER_APPLICATIONS_FOR_A_REPOSITORY`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `table`, `value`, `list`, `button`, `actions`, `form`
- **Recomendado**: `table` con las columnas del recurso
- **Limitaciones**: Devuelve 7 binarios en la versión 2.338.2 con su `sha256_checksum`; el enlace apunta a las releases de `actions/runner`.

> [!note] Respuesta verificada
> Devuelve 7 binarios en la versión 2.338.2 con su sha256_checksum; el enlace apunta a las releases de actions/runner.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_RUNNER_APPLICATIONS_FOR_A_REPOSITORY
path: details
label: Runner por plataforma
link: "{{download_url}}"
limit: 10
empty: Sin descargas.
refresh: manual
columns:
  - label: Sistema
    path: os
  - label: Arquitectura
    path: architecture
  - label: Archivo
    path: filename
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```
