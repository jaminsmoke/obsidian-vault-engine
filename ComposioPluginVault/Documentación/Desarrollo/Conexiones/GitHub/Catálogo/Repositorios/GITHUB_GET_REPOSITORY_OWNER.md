---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_REPOSITORY_OWNER"
nombre: "Get Repository Owner"
familia: "Repositorios"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - value
  - fields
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
  - "Propietario del repositorio"
---

# Propietario del repositorio

Tool `GITHUB_GET_REPOSITORY_OWNER` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_REPOSITORY_OWNER`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields`
- **Limitaciones**: Funciona con usuarios y organizaciones públicas.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_REPOSITORY_OWNER
label: Propietario
refresh: manual
props:
  - path: login
    label: Usuario
    format: link
    hrefPath: url
  - path: name
    label: Nombre
  - path: repositories.totalCount
    label: Repositorios
    format: number
  - path: location
    label: Ubicación
  - path: website_url
    label: Sitio web
    format: link
args:
  login: jaminsmoke
```
