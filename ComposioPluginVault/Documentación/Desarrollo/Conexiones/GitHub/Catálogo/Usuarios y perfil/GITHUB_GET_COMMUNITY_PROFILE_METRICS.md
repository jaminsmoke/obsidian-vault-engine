---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_COMMUNITY_PROFILE_METRICS"
nombre: "Salud comunitaria del repositorio"
familia: "Usuarios y perfil"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
  - button
  - actions
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Perfil comunitario"
---
# Salud comunitaria del repositorio

Tool `GITHUB_GET_COMMUNITY_PROFILE_METRICS` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_COMMUNITY_PROFILE_METRICS`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: `obsidian-composio-tools`: salud 42 %, licencia MIT y README presentes; sin código de conducta, contribución ni plantillas de issues/PR.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Mide qué archivos de comunidad tiene el repositorio y su porcentaje de salud.

```composio
type: fields
tool: GITHUB_GET_COMMUNITY_PROFILE_METRICS
label: "Salud comunitaria"
refresh: manual
args:
  owner: "jaminsmoke"
  repo: "obsidian-composio-tools"
props:
- path: "health_percentage"
  label: "Salud"
  format: number
- path: "description"
  label: "Descripción"
- path: "files.license.spdx_id"
  label: "Licencia"
- path: "files.readme.html_url"
  label: "README"
  format: link
- path: "files.license.name"
  label: "Licencia (nombre)"
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: value
tool: GITHUB_GET_COMMUNITY_PROFILE_METRICS
label: "Salud"
path: "health_percentage"
format: number
refresh: manual
args:
  owner: "jaminsmoke"
  repo: "obsidian-composio-tools"
```
