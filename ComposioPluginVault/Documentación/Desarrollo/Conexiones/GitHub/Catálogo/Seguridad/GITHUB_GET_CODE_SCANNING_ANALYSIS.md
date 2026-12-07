---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_CODE_SCANNING_ANALYSIS"
nombre: "Get a code scanning analysis for a repository"
familia: "Seguridad"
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
  - "Análisis de code scanning"
---

# Análisis de code scanning

Tool `GITHUB_GET_CODE_SCANNING_ANALYSIS` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_CODE_SCANNING_ANALYSIS`
- **Familia**: Seguridad
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos principales
- **Limitaciones**: El `analysis_id` sale del listado de análisis del repositorio; un id inventado devuelve 404.

> [!note] Respuesta verificada
> El analysis_id sale del listado de análisis del repositorio; un id inventado devuelve 404.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Análisis `2277856845` de `jaminsmoke/PersonalBar`:

```composio
type: fields
tool: GITHUB_GET_CODE_SCANNING_ANALYSIS
label: Análisis de code scanning
refresh: manual
props:
  - path: id
    label: ID
  - path: ref
    label: Referencia
  - path: results_count
    label: Resultados
  - path: rules_count
    label: Reglas
  - path: sarif_id
    label: SARIF
  - path: created_at
    label: Fecha
    format: date
args:
  owner: jaminsmoke
  repo: PersonalBar
  analysis_id: "2277856845"
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_GET_CODE_SCANNING_ANALYSIS
label: Formulario compatible
description: Mismos argumentos que el ejemplo, con campos editables.
submit: Ejecutar
fields:
- key: owner
  label: Propietario
  default: "jaminsmoke"
  required: true
- key: repo
  label: Repositorio
  default: "PersonalBar"
  required: true
- key: analysis_id
  label: ID del análisis
  default: "2277856845"
  required: true
args:
  owner: jaminsmoke
  repo: PersonalBar
  analysis_id: 2277856845
```
