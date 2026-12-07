---
tags:
  - composio
  - github-tool
slug: "GITHUB_DEPENDENCY_GRAPH_GENERATE_SBOM_REPORT"
nombre: "Generar informe SBOM del repositorio"
familia: "Dependencias y SBOM"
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
  - "Generar informe SBOM del repositorio"
---

# Generar informe SBOM del repositorio

Tool `GITHUB_DEPENDENCY_GRAPH_GENERATE_SBOM_REPORT` · lectura · Dependencias y SBOM.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DEPENDENCY_GRAPH_GENERATE_SBOM_REPORT`
- **Familia**: Dependencias y SBOM
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con la URL del informe y su uuid
- **Limitaciones**: No devuelve el documento en la respuesta: entrega un `sbom_url` con el uuid del informe (`…/dependency-graph/sbom/fetch-report/e4fdd08c-…`), que hay que pasar a `FETCH_SBOM_REPORT`. En `PersonalBar` funciona porque el grafo de dependencias de Gradle está activo; sin dependencias registradas el informe no existe.

> [!note] Respuesta verificada
> No devuelve el documento en la respuesta: entrega un sbom_url con el uuid del informe (…/dependency-graph/sbom/fetch-report/e4fdd08c-…), que hay que pasar a FETCH_SBOM_REPORT.

Pide a GitHub que genere el informe SBOM del grafo de dependencias de un repositorio y devuelve la URL para recogerlo.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_DEPENDENCY_GRAPH_GENERATE_SBOM_REPORT
label: Generar informe SBOM
refresh: manual
props:
  - path: sbom_url
    label: URL del informe
args:
  owner: jaminsmoke
  repo: PersonalBar
```

