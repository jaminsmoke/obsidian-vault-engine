---
tags:
  - composio
  - github-tool
slug: "GITHUB_DEPENDENCY_GRAPH_FETCH_SBOM_REPORT"
nombre: "Recoger el informe SBOM generado"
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
  - "Recoger el informe SBOM generado"
---

# Recoger el informe SBOM generado

Tool `GITHUB_DEPENDENCY_GRAPH_FETCH_SBOM_REPORT` · lectura · Dependencias y SBOM.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DEPENDENCY_GRAPH_FETCH_SBOM_REPORT`
- **Familia**: Dependencias y SBOM
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con la cabecera SPDX del informe
- **Limitaciones**: Necesita el `sbom_uuid` que devuelve `GENERATE_SBOM_REPORT`; el de `PersonalBar` es `e4fdd08c-0ad8-4481-b297-4b7d251762ea`. Devuelve el documento SPDX **directo**, sin la envoltura `sbom` que usa `EXPORT_SBOM_FOR_REPO`, con 196 paquetes y 908 relaciones.

> [!note] Respuesta verificada
> Necesita el sbom_uuid que devuelve GENERATE_SBOM_REPORT; el de PersonalBar es e4fdd08c-0ad8-4481-b297-4b7d251762ea.

Recoge el documento SPDX de un informe SBOM ya generado a partir de su uuid.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_DEPENDENCY_GRAPH_FETCH_SBOM_REPORT
label: Informe SBOM del repositorio
refresh: manual
props:
  - path: name
    label: Documento
  - path: spdxVersion
    label: Versión SPDX
  - path: dataLicense
    label: Licencia de datos
args:
  owner: jaminsmoke
  repo: PersonalBar
  sbom_uuid: e4fdd08c-0ad8-4481-b297-4b7d251762ea
```

