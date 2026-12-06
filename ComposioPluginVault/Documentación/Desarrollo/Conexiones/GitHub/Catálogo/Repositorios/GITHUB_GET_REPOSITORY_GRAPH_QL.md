---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_REPOSITORY_GRAPH_QL"
nombre: "Get Repository via GraphQL"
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
  - "Resumen GraphQL del repositorio"
---

# Resumen GraphQL del repositorio

Tool `GITHUB_GET_REPOSITORY_GRAPH_QL` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_REPOSITORY_GRAPH_QL`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields`
- **Limitaciones**: Algunos campos solo aparecen con permisos de administración.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_REPOSITORY_GRAPH_QL
label: Resumen del repositorio
refresh: manual
props:
  - path: nameWithOwner
    label: Repositorio
    format: link
    hrefPath: url
  - path: stargazerCount
    label: Estrellas
    format: number
  - path: forkCount
    label: Forks
    format: number
  - path: primaryLanguage.name
    label: Lenguaje principal
  - path: licenseInfo.name
    label: Licencia
args:
  owner: jaminsmoke
  name: obsidian-composio-tools
  followRenames: true
```
