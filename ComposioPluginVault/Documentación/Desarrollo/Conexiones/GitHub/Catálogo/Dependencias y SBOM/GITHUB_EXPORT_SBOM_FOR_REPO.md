---
tags:
  - composio
  - github-tool
slug: "GITHUB_EXPORT_SBOM_FOR_REPO"
nombre: "Exportar el SBOM del repositorio"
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
  - "Exportar el SBOM del repositorio"
---

# Exportar el SBOM del repositorio

Tool `GITHUB_EXPORT_SBOM_FOR_REPO` · lectura · Dependencias y SBOM.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_EXPORT_SBOM_FOR_REPO`
- **Familia**: Dependencias y SBOM
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con la cabecera y el primer paquete
- **Limitaciones**: Devuelve el documento SPDX dentro de `sbom`: 196 paquetes y 908 relaciones en `SPDX-2.3`, con creadores `protobom`, `GitHub Dependency Graph Gradle Plugin` y `dependabot`. Las licencias Maven llegan casi siempre en `null`; la primera entrada, `mkdocs-material` 9.7.7, sí trae `MIT`.

> [!note] Respuesta verificada
> Devuelve el documento SPDX dentro de sbom: 196 paquetes y 908 relaciones en SPDX-2.3, con creadores protobom, GitHub Dependency Graph Gradle Plugin y dependabot.

Exporta el SBOM del repositorio en formato SPDX sin pasar por un informe previo.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_EXPORT_SBOM_FOR_REPO
label: SBOM del repositorio
refresh: manual
props:
  - path: sbom.name
    label: Documento
  - path: sbom.spdxVersion
    label: Versión SPDX
  - path: sbom.packages[0].name
    label: Primer paquete
  - path: sbom.packages[0].licenseConcluded
    label: Licencia
args:
  owner: jaminsmoke
  repo: PersonalBar
```

