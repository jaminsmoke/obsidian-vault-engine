---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_CODE_SCANNING_ANALYSES_FOR_A_REPOSITORY"
nombre: "List code scanning analyses for a repository"
familia: "Seguridad"
tipo: "lectura"
bloque_recomendado:
  - table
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
  - "Análisis CodeQL"
---

# Análisis de code scanning del repositorio

Tool `GITHUB_LIST_CODE_SCANNING_ANALYSES_FOR_A_REPOSITORY` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_CODE_SCANNING_ANALYSES_FOR_A_REPOSITORY`
- **Familia**: Seguridad
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con las columnas clave
- **Limitaciones**: `PersonalBar` acumula 30 análisis; cada fila trae su propio `sarif_id` para encadenar con la tool de subidas.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Análisis de `jaminsmoke/PersonalBar`:

```composio
type: table
tool: GITHUB_LIST_CODE_SCANNING_ANALYSES_FOR_A_REPOSITORY
path: analyses
label: Análisis de code scanning
limit: 10
empty: Sin análisis.
refresh: manual
columns:
  - label: ID
    path: id
  - label: Categoría
    path: category
  - label: Resultados
    path: results_count
  - label: Reglas
    path: rules_count
  - label: Fecha
    path: created_at
    format: date
args:
  owner: jaminsmoke
  repo: PersonalBar
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_CODE_SCANNING_ANALYSES_FOR_A_REPOSITORY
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
args:
  owner: jaminsmoke
  repo: PersonalBar
```
